"use client";

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fadeIn" style={{ backdropFilter: 'blur(4px)' }}>
      <div className="card-clay max-w-md w-full p-6 animate-scaleIn">
        <h3 className="text-xl font-bold text-text-primary mb-4 flex items-center gap-2">
          <span className="text-warning">⚠</span>
          {title}
        </h3>
        <p className="text-text-secondary mb-6 whitespace-pre-line">{message}</p>
        <div className="flex gap-3 justify-end">
          <button
            onClick={onCancel}
            className="btn-clay px-6 py-3 font-semibold min-w-[100px] text-text-primary"
          >
            キャンセル
          </button>
          <button
            onClick={onConfirm}
            className="btn-clay-secondary px-6 py-3 font-semibold min-w-[100px]"
          >
            実行
          </button>
        </div>
      </div>
    </div>
  );
}
