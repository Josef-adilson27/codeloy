"use client";

import React, { ReactNode, useEffect, useId, useRef } from "react";
import { MdOutlineClose } from "react-icons/md";
import { IconType } from "react-icons";

export type ModalSize = "sm" | "md" | "lg" | "xl" | "2xl";
export type ModalTone = "default" | "danger" | "warning" | "success";

const SIZE_CLASSES: Record<ModalSize, string> = {
  sm: "max-w-md",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  "2xl": "max-w-5xl",
};

const TONE_ICON_CLASSES: Record<ModalTone, string> = {
  default: "bg-blue-500/10 border-blue-500/20 text-blue-400",
  danger: "bg-red-500/10 border-red-500/20 text-red-400",
  warning: "bg-amber-500/10 border-amber-500/20 text-amber-400",
  success: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
};

let openModalLockCount = 0;
let savedBodyOverflow: string | null = null;

interface ModalWrapperProps {
  children: ReactNode;
  onClose: () => void;
  title: string;
  desc?: ReactNode;
  icon?: IconType;
  tone?: ModalTone;
  size?: ModalSize;
  disableClose?: boolean;
  hideCloseButton?: boolean;
  footer?: ReactNode;
  className?: string;
}

const ModalWrapper = ({
  children,
  onClose,
  title,
  desc,
  icon: Icon,
  tone = "default",
  size = "md",
  disableClose = false,
  hideCloseButton = false,
  footer,
  className = "",
}: ModalWrapperProps) => {
  const titleId = useId();
  const descId = useId();
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (openModalLockCount === 0) {
      savedBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
    }
    openModalLockCount += 1;

    return () => {
      openModalLockCount = Math.max(0, openModalLockCount - 1);
      if (openModalLockCount === 0) {
        document.body.style.overflow = savedBodyOverflow ?? "";
        savedBodyOverflow = null;
      }
    };
  }, []);

  useEffect(() => {
    if (disableClose) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCloseRef.current();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [disableClose]);

  const handleBackdropClick = () => {
    if (!disableClose) {
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={desc ? descId : undefined}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-black/65 backdrop-blur-sm"
        onClick={handleBackdropClick}
      />

      {/* Modal */}
      <div
        className={`card-modal relative z-10 w-full ${SIZE_CLASSES[size]} max-h-[calc(100dvh-1.5rem)] sm:max-h-[90dvh] animate-fade-zoom flex flex-col overflow-hidden p-4 sm:p-6 shadow-2xl shadow-black/60 border border-white/[0.08] ${className}`}
      >
        {/* Header */}
        <div className="flex gap-3 items-start justify-between pb-3.5 sm:pb-4 mb-3.5 sm:mb-4 border-b border-gray-800/90 shrink-0">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            {Icon && (
              <div
                aria-hidden="true"
                className={`p-2 rounded-xl border shrink-0 ${TONE_ICON_CLASSES[tone]}`}
              >
                <Icon className="w-5 h-5" />
              </div>
            )}

            <div className="flex-1 min-w-0">
              <h2
                id={titleId}
                className="text-lg sm:text-xl font-semibold text-white break-words leading-snug"
              >
                {title}
              </h2>
              {desc && (
                <div
                  id={descId}
                  className="text-xs sm:text-sm whitespace-pre-line text-gray-400 mt-1 break-words leading-relaxed"
                >
                  {desc}
                </div>
              )}
            </div>
          </div>

          {!hideCloseButton && (
            <button
              type="button"
              onClick={onClose}
              disabled={disableClose}
              aria-label="Закрыть модальное окно"
              className="shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-gray-800/70 hover:bg-gray-700/80 border border-gray-700/70 text-gray-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40"
            >
              <MdOutlineClose className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          )}
        </div>

        {/* Content */}
        <div className="overflow-y-auto overflow-x-hidden custom-scroll flex-1 min-h-0">
          {children}
        </div>

        {footer && (
          <div className="pt-4 mt-4 border-t border-gray-800/80 shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

export default ModalWrapper;