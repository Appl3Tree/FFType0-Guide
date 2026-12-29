import { useCallback, useEffect, useRef, useState } from 'react';

interface WakeLockSentinelLike extends EventTarget {
  readonly released: boolean;
  release: () => Promise<void>;
}

interface NavigatorWithWakeLock {
  wakeLock?: {
    request: (type: 'screen') => Promise<WakeLockSentinelLike>;
  };
}

export interface UseWakeLockResult {
  supported: boolean;
  enabled: boolean;
  active: boolean;
  toggle: () => void;
  setEnabled: (next: boolean) => void;
}

function getWakeLockApi(): NavigatorWithWakeLock['wakeLock'] | undefined {
  if (typeof navigator === 'undefined') return undefined;
  const nav = navigator as Navigator & NavigatorWithWakeLock;
  if (!nav.wakeLock || typeof nav.wakeLock.request !== 'function') return undefined;
  return nav.wakeLock;
}

export function useWakeLock(): UseWakeLockResult {
  const supported = getWakeLockApi() !== undefined;
  const [enabled, setEnabledState] = useState(false);
  const [active, setActive] = useState(false);

  const enabledRef = useRef(false);
  const mountedRef = useRef(true);
  const acquiringRef = useRef<Promise<void> | null>(null);
  const sentinelRef = useRef<WakeLockSentinelLike | null>(null);
  const releaseListenerRef = useRef<(() => void) | null>(null);

  const cleanupSentinel = useCallback(async () => {
    const sentinel = sentinelRef.current;
    const listener = releaseListenerRef.current;
    sentinelRef.current = null;
    releaseListenerRef.current = null;
    if (sentinel) {
      if (listener) {
        sentinel.removeEventListener('release', listener);
      }
      if (!sentinel.released) {
        try {
          await sentinel.release();
        } catch {
          // Ignore release failures when tab is closing or already released
        }
      }
    }
    if (mountedRef.current) {
      setActive(false);
    }
  }, []);

  const acquireLock = useCallback((): Promise<void> => {
    const api = getWakeLockApi();
    if (!api || !enabledRef.current || !mountedRef.current) return Promise.resolve();
    if (typeof document !== 'undefined' && document.visibilityState !== 'visible') {
      return Promise.resolve();
    }
    if (sentinelRef.current && !sentinelRef.current.released) {
      setActive(true);
      return Promise.resolve();
    }
    if (acquiringRef.current) {
      return acquiringRef.current;
    }

    const requestPromise = (async () => {
      try {
        const sentinel = await api.request('screen');
        if (
          !mountedRef.current ||
          !enabledRef.current ||
          (sentinelRef.current && !sentinelRef.current.released)
        ) {
          try {
            await sentinel.release();
          } catch {
            // Ignore cleanup errors
          }
          return;
        }
        const onRelease = () => {
          if (sentinelRef.current === sentinel) {
            sentinelRef.current = null;
            releaseListenerRef.current = null;
          }
          if (mountedRef.current) {
            setActive(false);
          }
        };
        sentinel.addEventListener('release', onRelease);
        sentinelRef.current = sentinel;
        releaseListenerRef.current = onRelease;
        setActive(true);
      } catch {
        if (mountedRef.current) {
          setActive(false);
        }
      } finally {
        acquiringRef.current = null;
      }
    })();

    acquiringRef.current = requestPromise;
    return requestPromise;
  }, []);

  const setEnabled = useCallback(
    (next: boolean) => {
      if (!supported) return;
      enabledRef.current = next;
      setEnabledState(next);
      if (next) {
        void acquireLock();
      } else {
        void cleanupSentinel();
      }
    },
    [supported, acquireLock, cleanupSentinel],
  );

  const toggle = useCallback(() => {
    setEnabled(!enabledRef.current);
  }, [setEnabled]);

  useEffect(() => {
    mountedRef.current = true;
    if (!supported || typeof document === 'undefined') {
      return () => {
        mountedRef.current = false;
      };
    }

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible' && enabledRef.current) {
        void acquireLock();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      mountedRef.current = false;
      document.removeEventListener('visibilitychange', onVisibilityChange);
      void cleanupSentinel();
    };
  }, [supported, acquireLock, cleanupSentinel]);

  return {
    supported,
    enabled,
    active,
    toggle,
    setEnabled,
  };
}
