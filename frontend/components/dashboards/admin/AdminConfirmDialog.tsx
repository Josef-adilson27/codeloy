"use client";

import { FiAlertTriangle, FiX } from "react-icons/fi";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

interface AdminConfirmDialogProps {
  isOpen: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  variant?: "danger" | "warn";
  isPending?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const AdminConfirmDialog = ({
  isOpen,
  title,
  description,
  confirmLabel = "Подтвердить",
  variant = "danger",
  isPending = false,
  onConfirm,
  onCancel,
}: AdminConfirmDialogProps) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-confirm-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-[var(--card-modal)] border border-[var(--border-card)] p-6 space-y-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                variant === "danger"
                  ? "bg-rose-500/15 text-rose-400"
                  : "bg-amber-500/15 text-amber-400"
              }`}
            >
              <FiAlertTriangle className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3
                id="admin-confirm-title"
                className="text-base font-semibold text-white"
              >
                {title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                {description}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Закрыть диалог"
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-white/[0.06]">
          <PrimaryButton
            variant="gray_800"
            size="sm"
            onClick={onCancel}
            disabled={isPending}
          >
            Отмена
          </PrimaryButton>
          <PrimaryButton
            variant={variant === "danger" ? "danger" : "warn"}
            size="sm"
            loading={isPending}
            onClick={onConfirm}
          >
            {confirmLabel}
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
};
