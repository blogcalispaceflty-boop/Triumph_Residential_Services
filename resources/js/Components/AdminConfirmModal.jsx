import { useEffect, useId, useRef } from "react";

export default function AdminConfirmModal({
    show,
    title,
    message,
    confirmText = "Confirm",
    cancelText = "Cancel",
    danger = false,
    loading = false,
    error,
    children,
    onConfirm,
    onClose,
}) {
    const dialogRef = useRef(null);
    const cancelRef = useRef(null);
    const titleId = useId();
    const messageId = useId();

    useEffect(() => {
        const dialog = dialogRef.current;

        if (show && !dialog.open) {
            dialog.showModal();
            cancelRef.current?.focus();
        }

        if (!show && dialog.open) {
            dialog.close();
        }
    }, [show]);

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={titleId}
            aria-describedby={messageId}
            onCancel={(event) => {
                event.preventDefault();
                if (!loading) onClose();
            }}
            className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-2xl border border-heading/10 bg-white p-0 text-heading shadow-xl backdrop:bg-heading/55"
        >
            <div className="border-b border-heading/10 bg-background px-6 py-4">
                <h2 id={titleId} className="text-base font-semibold">{title}</h2>
            </div>
            <div className="px-6 py-5">
                <p id={messageId} className="break-words text-sm text-text">{message}</p>
                {children}
                {error && <p role="alert" className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p>}
            </div>
            <div className="flex flex-wrap justify-end gap-2 border-t border-heading/10 px-6 py-4">
                <button
                    ref={cancelRef}
                    type="button"
                    disabled={loading}
                    onClick={onClose}
                    className="rounded-full border border-gray-200 bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-200 disabled:opacity-50"
                >
                    {cancelText}
                </button>
                <button
                    type="button"
                    disabled={loading}
                    onClick={onConfirm}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white disabled:cursor-wait disabled:opacity-60 ${danger ? "bg-red-700 hover:bg-red-800" : "bg-primary hover:bg-primary/90"}`}
                >
                    {loading && <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white motion-reduce:animate-none" />}
                    {loading ? "Please wait…" : confirmText}
                </button>
            </div>
        </dialog>
    );
}
