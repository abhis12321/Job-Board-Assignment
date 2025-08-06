"use client";

"use client";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { useState, createContext, useContext } from "react";
import { X } from "lucide-react";

// Toast Context and Hook
const ToastContext = createContext();

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const toast = ({ title, description, variant = "default" }) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newToast = { id, title, description, variant };
    setToasts((prev) => [...prev, newToast]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 3000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  return (
    <ReactQueryProvider>
      <ToastContext.Provider value={{ toast, toasts, removeToast }}>
        {children}
      </ToastContext.Provider>
    </ReactQueryProvider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    alert("useToast must be used within ToastProvider");
  }
  return context;
}

// Toast Component
function Toast({ toast, onRemove }) {
  const variantClasses = {
    default: "bg-green-100 border-green-300 text-green-600",
    destructive: "bg-red-50 border-red-200 text-red-800",
  };

  return (
    <div
      className={`relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all ${
        variantClasses[toast.variant || "default"]
      }`}
    >
      <div className="grid gap-1">
        {toast.title && (
          <div className="text-sm font-semibold">{toast.title}</div>
        )}
        {toast.description && (
          <div className="text-sm opacity-90">{toast.description}</div>
        )}
      </div>
      <button
        onClick={() => onRemove(toast.id)}
        className="absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

// Toaster Component
export function Toaster() {
  const { toasts, removeToast } = useToast();

  return (
    <div className="fixed bottom-0 right-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all hover:shadow-md mb-2"
        >
          <Toast toast={toast} onRemove={removeToast} />
        </div>
      ))}
    </div>
  );
}

// additional react-query provider
function ReactQueryProvider({ children }) {
  const [client] = useState(new QueryClient());
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
