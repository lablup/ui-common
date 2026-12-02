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
 */
import {
  Component as ReactComponent,
  lazy,
  type ComponentType,
  type LazyExoticComponent,
  type ReactNode,
} from "react";

/** A dialog module that did not load. `ModalLoadBoundary` catches only this. */
export class ModalLoadError extends Error {
  constructor(cause: unknown) {
    super("A DataGrid dialog failed to load", { cause });
    this.name = "ModalLoadError";
  }
}

export interface LazyModal<P> {
  /** Start loading, if it has not started. Never rejects. */
  prefetch(): void;
  /** The dialog, for rendering inside `Suspense` and `ModalLoadBoundary`. */
  readonly Component: LazyExoticComponent<ComponentType<P>>;
  /** After a failed load: render the next open through a fresh `lazy`. */
  reset(): void;
}

export function lazyModal<P>(load: () => Promise<ComponentType<P>>): LazyModal<P> {
  let pending: Promise<ComponentType<P>> | undefined;
  const start = () =>
    (pending ??= load().catch((cause: unknown) => {
      pending = undefined;
      throw new ModalLoadError(cause);
    }));
  const create = () => lazy(() => start().then((Loaded) => ({ default: Loaded })));
  let current = create();
  return {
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
