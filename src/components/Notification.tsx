import { useEffect, useRef } from 'react';
import { CheckCircle, XCircle, X } from 'lucide-react';

interface NotificationProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
}

export const Notification = ({ message, type, onClose }: NotificationProps) => {
  const notificationRef = useRef<HTMLDivElement>(null);

  // Auto close after 5 seconds
  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  // Close on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className="fixed top-4 right-4 z-50 animate-fade-in">
      <div
        ref={notificationRef}
        className={`flex items-center gap-3 px-6 py-4 rounded-lg shadow-2xl text-white transition-all duration-300 ${
          type === 'success'
            ? 'bg-gradient-to-r from-green-500 to-emerald-600'
            : 'bg-gradient-to-r from-red-500 to-rose-600'
        }`}
      >
        {type === 'success' ? (
          <CheckCircle size={24} />
        ) : (
          <XCircle size={24} />
        )}

        <p className="font-semibold">{message}</p>

        <button
          onClick={onClose}
          className="ml-4 hover:bg-white hover:bg-opacity-20 rounded-full p-1 transition-all"
        >
          <X size={20} />
        </button>
      </div>
    </div>
  );
};
