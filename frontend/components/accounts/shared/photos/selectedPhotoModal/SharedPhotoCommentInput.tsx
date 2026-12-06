"use client";

import { FiLoader, FiSend } from "react-icons/fi";

interface PhotoCommentInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  isPending: boolean;
}

export function SharedPhotoCommentInput({
  value,
  onChange,
  onSubmit,
  isPending,
}: PhotoCommentInputProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey && value.trim() && !isPending) {
      e.preventDefault();
      onSubmit();
    }
  };

  return (
    <div className="p-4 border-t border-white/[0.07] flex items-center gap-2.5 bg-[#121318]">
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={isPending}
        maxLength={500}
        placeholder="Написать комментарий..."
        className="flex-1 min-w-0 min-h-[40px] bg-white/[0.04] border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500/50 transition disabled:opacity-60"
      />
      <button
        type="button"
        onClick={onSubmit}
        disabled={!value.trim() || isPending}
        aria-label="Отправить комментарий"
        className="w-10 h-10 rounded-xl bg-white text-gray-950 hover:bg-gray-100 transition flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white"
      >
        {isPending ? (
          <FiLoader className="w-4 h-4 animate-spin" />
        ) : (
          <FiSend className="w-4 h-4" />
        )}
      </button>
    </div>
  );
}