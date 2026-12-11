import { X } from 'lucide-react';

export default function ConfirmModal({
  show,
  title = 'Confirm Action',
  message = 'Are you sure?',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  onClose,
  danger = false,
}) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#0b1220] w-full max-w-md rounded-2xl border border-white/10 shadow-xl p-6 animate-scaleIn">
        
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">
            {title}
          </h3>
          <button onClick={onClose} className="text-white/60 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <p className="text-white/70 mb-6">
          {message}
        </p>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition"
          >
            {cancelText}
          </button>

          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`px-4 py-2 rounded-lg text-white transition
              ${danger
                ? 'bg-red-600 hover:bg-red-700'
                : 'bg-[#d4af37] hover:bg-[#b8962e]'
              }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
