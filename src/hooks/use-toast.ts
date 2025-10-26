import { useCallback, useRef } from 'react';

export type Toast = {
  id: string;
  title?: string;
  description?: string;
  action?: React.ReactNode;
  [key: string]: unknown;
};

export function useToast() {
  const toastsRef = useRef<Toast[]>([]);

  const addToast = useCallback((toast: Toast) => {
    toastsRef.current = [...toastsRef.current, toast];
  }, []);

  const removeToast = useCallback((id: string) => {
    toastsRef.current = toastsRef.current.filter((t) => t.id !== id);
  }, []);

  return {
    toasts: toastsRef.current,
    addToast,
    removeToast,
  };
}
