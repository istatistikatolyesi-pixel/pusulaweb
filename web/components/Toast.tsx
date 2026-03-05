'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react';
import { useToast } from '@/contexts/ToastContext';

const toastConfig = {
  success: {
    icon: CheckCircle,
    bg: 'bg-gradient-to-r from-emerald-500 to-green-500',
    border: 'border-emerald-400/30',
  },
  error: {
    icon: XCircle,
    bg: 'bg-gradient-to-r from-red-500 to-rose-500',
    border: 'border-red-400/30',
  },
  warning: {
    icon: AlertCircle,
    bg: 'bg-gradient-to-r from-amber-500 to-orange-500',
    border: 'border-amber-400/30',
  },
  info: {
    icon: Info,
    bg: 'bg-gradient-to-r from-purple-500 to-violet-500',
    border: 'border-purple-400/30',
  },
};

export default function ToastContainer() {
  const { toasts, removeToast } = useToast();

  return (
    <div className="fixed bottom-4 left-4 z-[9999] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      <AnimatePresence mode="popLayout">
        {toasts.map(toast => {
          const config = toastConfig[toast.type];
          const Icon = config.icon;

          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: -20, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              className={`pointer-events-auto ${config.bg} backdrop-blur-xl rounded-2xl px-4 py-3 shadow-2xl border ${config.border} flex items-center gap-3`}
            >
              <Icon className="w-5 h-5 text-white flex-shrink-0" />
              <p className="text-white text-sm font-medium flex-1 leading-snug">
                {toast.message}
              </p>
              <button
                onClick={() => removeToast(toast.id)}
                className="text-white/70 hover:text-white transition-colors flex-shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
