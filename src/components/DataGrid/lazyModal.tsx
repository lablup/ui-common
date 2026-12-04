/**
 * A dialog `DataGrid` loads on first open instead of with the grid. Most grids
 * are never configured or exported in a session, and the settings dialog
 * carries dnd-kit.
 *
 * One module load is shared by every grid. `prefetch` starts it (the trigger
 * calls it on pointer-enter and focus) and `Component` renders through
 * `React.lazy`. A failed load is forgotten, and `reset` swaps in a fresh
 * `lazy`, because a `lazy` that rejected once rethrows on every render: the
 * next open loads again.
 *
 * `useLazyModalLoading` puts a trigger into its loading state while a click
 * waits for the module, unless the module arrives within `LOADING_GRACE_MS`.
 * `lazyModalComponent` and `useLazyModalTrigger` put the pieces together for
 * the public `Lazy*` dialogs and their hooks (LazyDataGridModals.tsx).
 */
import {
  Component as ReactComponent,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type LazyExoticComponent,
  type ReactElement,
  type ReactNode,
} from "react";

/** How long a click waits for the module before its trigger shows loading. */
export const LOADING_GRACE_MS = 150;

/** A dialog module that did not load. `ModalLoadBoundary` catches only this. */
export class ModalLoadError extends Error {
  constructor(cause: unknown) {
    super("A DataGrid dialog failed to load", { cause });
    this.name = "ModalLoadError";
  }
}

/** The load half of a `LazyModal`, which `useLazyModalLoading` watches. */
export interface ModalLoad {
  /** Whether the module has arrived. */
  readonly isLoaded: boolean;
  /** Start loading, if it has not started. Rejects with `ModalLoadError`. */
  load(): Promise<unknown>;
}

export interface LazyModal<P> extends ModalLoad {
  /** Start loading, if it has not started. Never rejects. */
  prefetch(): void;
  /** The dialog, for rendering inside `Suspense` and `ModalLoadBoundary`. */
  readonly Component: LazyExoticComponent<ComponentType<P>>;
  /** The dialog itself once the load has succeeded, to render without suspending. */
  readonly loaded: ComponentType<P> | undefined;
  /** After a failed load: render the next open through a fresh `lazy`. */
  reset(): void;
  /**
   * At the start of an open: swap in a fresh `lazy` if a load failed since
   * the current one was made, even one no mounted dialog saw (a prefetch, or
   * a dialog that unmounted while it loaded). The dialog decides it once per
   * open; an ancestor Suspense that retries before the dialog commits can
   * repeat it, one load per retry after a failure, never self-sustaining.
   */
  renew(): void;
}

export function lazyModal<P>(load: () => Promise<ComponentType<P>>): LazyModal<P> {
  let pending: Promise<ComponentType<P>> | undefined;
  let isLoaded = false;
  let loaded: ComponentType<P> | undefined;
  let hasFailed = false;
  const start = () =>
    (pending ??= load().then(
      (Loaded) => {
        isLoaded = true;
        loaded = Loaded;
        return Loaded;
      },
      (cause: unknown) => {
        pending = undefined;
        hasFailed = true;
        throw new ModalLoadError(cause);
      },
    ));
  const create = () => lazy(() => start().then((Loaded) => ({ default: Loaded })));
  let current = create();
  const reset = () => {
    hasFailed = false;
    current = create();
  };
  return {
    get isLoaded() {
      return isLoaded;
    },
    load: start,
    prefetch() {
      start().catch(() => {});
    },
    get Component() {
      return current;
    },
    get loaded() {
      return loaded;
    },
    reset,
    renew() {
      if (hasFailed) reset();
    },
  };
}

interface ModalLoadBoundaryProps {
  /** Called once the load failed; the caller closes the dialog and resets. */
  onLoadError: (error: ModalLoadError) => void;
  children: ReactNode;
}

/**
 * Renders nothing when its dialog failed to load and tells the caller, so the
 * trigger works again. Any other error goes on to the consumer's boundary.
 */
export class ModalLoadBoundary extends ReactComponent<
  ModalLoadBoundaryProps,
  { error: unknown }
> {
  override state = { error: undefined as unknown };

  static getDerivedStateFromError(error: unknown) {
    return { error };
  }

  override componentDidCatch(error: unknown) {
    if (error instanceof ModalLoadError) this.props.onLoadError(error);
  }

  override render() {
    const { error } = this.state;
    if (error === undefined) return this.props.children;
    if (error instanceof ModalLoadError) return null;
    throw error;
  }
}

/**
 * A trigger's loading state for its lazy dialog. Call `request` on click: if
 * the module is not in yet, `isLoading` turns on after `LOADING_GRACE_MS` and
 * off once the module arrives or fails. Hover and focus prefetch never set it.
 * Repeated requests while waiting share one wait.
 */
export function useLazyModalLoading(modal: ModalLoad): {
  isLoading: boolean;
  request: () => void;
} {
  const [isLoading, setIsLoading] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const isWaitingRef = useRef(false);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      clearTimeout(timerRef.current);
    };
  }, []);

  const request = useCallback(() => {
    if (modal.isLoaded || isWaitingRef.current) return;
    isWaitingRef.current = true;
    timerRef.current = setTimeout(() => setIsLoading(true), LOADING_GRACE_MS);
    const settle = () => {
      isWaitingRef.current = false;
      clearTimeout(timerRef.current);
      if (isMountedRef.current) setIsLoading(false);
    };
    modal.load().then(settle, settle);
  }, [modal]);

  return { isLoading, request };
}

/** The open state every lazy dialog takes, as `Modal` does. */
export interface LazyModalOpenProps {
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
}

/**
 * The dialog of `modal`, rendered only once it is first opened and kept
 * mounted after that, inside `Suspense` and `ModalLoadBoundary`. A failed load
 * unmounts it, resets `modal` and calls `onOpenChange(false)` once; it loads
 * again only on the next open (`isOpen` false, then true), so a parent that
 * keeps `isOpen` true does not retry in a loop. Other errors pass through.
 */
export function lazyModalComponent<P extends LazyModalOpenProps>(
  modal: LazyModal<P>,
  displayName: string,
): (props: P) => ReactElement | null {
  function LazyModalComponent(props: P): ReactElement | null {
    const { isOpen = false, onOpenChange } = props;
    // Each open renews a lazy a failed load left behind, decided here once per
    // open; LoadedOrLazy's retries never renew. An ancestor Suspense retrying
    // before this commits repeats it: at most one load per such retry.
    const [hasOpened, setHasOpened] = useState(() => {
      if (isOpen) modal.renew();
      return isOpen;
    });
    // Set by a failed load while open; cleared once the parent closes.
    const [hasFailedOpen, setHasFailedOpen] = useState(false);
    if (hasFailedOpen && !isOpen) setHasFailedOpen(false);
    if (isOpen && !hasOpened && !hasFailedOpen) {
      modal.renew();
      setHasOpened(true);
    }
    if (!hasOpened) return null;

    return (
      <ModalLoadBoundary
        onLoadError={() => {
          modal.reset();
          setHasOpened(false);
          setHasFailedOpen(true);
          onOpenChange?.(false);
        }}
      >
        <Suspense fallback={null}>
          <LoadedOrLazy modal={modal} props={props} />
        </Suspense>
      </ModalLoadBoundary>
    );
  }
  LazyModalComponent.displayName = displayName;
  return LazyModalComponent;
}

/**
 * A loaded dialog renders directly: a `lazy` suspends on its first render even
 * when its load has resolved, and React then delays the reveal (~300 ms).
 * Chosen once per mount, so the element type never changes mid-life.
 */
function LoadedOrLazy<P extends LazyModalOpenProps>({
  modal,
  props,
}: {
  modal: LazyModal<P>;
  props: P;
}): ReactElement {
  const [Dialog] = useState<ComponentType<P>>(
    () => modal.loaded ?? (modal.Component as ComponentType<P>),
  );
  return <Dialog {...props} />;
}

/** What a trigger spreads to open a lazy dialog (`Button`, `IconButton`). */
export interface LazyModalTriggerProps {
  /** On after `LOADING_GRACE_MS` while a click waits for the dialog. */
  isLoading: boolean;
  /** Opens the dialog. Never closes it. */
  onClick: () => void;
  /** Starts the load. Never sets `isLoading`. */
  onPointerEnter: () => void;
  /** Starts the load. Never sets `isLoading`. */
  onFocus: () => void;
}

export interface LazyModalTrigger {
  isOpen: boolean;
  /** Opens the dialog, starting its load and the loading grace period. */
  open: () => void;
  close: () => void;
  triggerProps: LazyModalTriggerProps;
  /** Spread onto the lazy dialog. */
  modalProps: { isOpen: boolean; onOpenChange: (isOpen: boolean) => void };
}

/** The open state of a lazy dialog and the props of the trigger that opens it. */
export function useLazyModalTrigger(
  modal: ModalLoad & { prefetch(): void },
): LazyModalTrigger {
  const [isOpen, setIsOpen] = useState(false);
  const { isLoading, request } = useLazyModalLoading(modal);
  const open = useCallback(() => {
    request();
    setIsOpen(true);
  }, [request]);
  const close = useCallback(() => setIsOpen(false), []);
  return useMemo(
    () => ({
      isOpen,
      open,
      close,
      triggerProps: {
        isLoading,
        onClick: open,
        onPointerEnter: modal.prefetch,
        onFocus: modal.prefetch,
      },
      modalProps: { isOpen, onOpenChange: setIsOpen },
    }),
    [isOpen, isLoading, open, close, modal],
  );
}
