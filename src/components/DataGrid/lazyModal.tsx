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
 */
import {
  Component as ReactComponent,
  lazy,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type LazyExoticComponent,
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
  /** After a failed load: render the next open through a fresh `lazy`. */
  reset(): void;
}

export function lazyModal<P>(load: () => Promise<ComponentType<P>>): LazyModal<P> {
  let pending: Promise<ComponentType<P>> | undefined;
  let isLoaded = false;
  const start = () =>
    (pending ??= load().then(
      (Loaded) => {
        isLoaded = true;
        return Loaded;
      },
      (cause: unknown) => {
        pending = undefined;
        throw new ModalLoadError(cause);
      },
    ));
  const create = () => lazy(() => start().then((Loaded) => ({ default: Loaded })));
  let current = create();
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
    reset() {
      current = create();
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
