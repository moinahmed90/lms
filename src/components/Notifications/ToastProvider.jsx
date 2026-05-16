import { createContext, useContext, useState } from 'react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    window.setTimeout(() => setToast(null), 3200);
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast ? (
        <div className="fixed bottom-6 right-6 z-50 w-80 rounded-3xl border border-slate-200 dark:border-slate-700 bg-slate-950 dark:bg-slate-900 px-4 py-3 text-white shadow-xl shadow-slate-900/20 sm:w-auto">
          <p className="text-sm font-semibold">{toast.type === 'error' ? 'Error' : 'Success'}</p>
          <p className="mt-1 text-sm text-slate-200 dark:text-slate-300">{toast.message}</p>
        </div>
      ) : null}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return context;
}
