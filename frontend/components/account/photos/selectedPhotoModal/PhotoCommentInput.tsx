// components/photo-modal/PhotoCommentInput.tsx
import { FiSend } from 'react-icons/fi';

interface PhotoCommentInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  isPending: boolean;
}

export function PhotoCommentInput({
  value,
  onChange,
  onSubmit,
  isPending,
}: PhotoCommentInputProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onSubmit();
    }
  };

  return (
    <div className="p-4 flex items-center gap-2.5">
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Написать комментарий..."
        className="flex-1 bg-white/[0.05] border border-white/10 rounded-full px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-amber-400/25 focus:border-amber-400/40 transition"
      />
      <button
        onClick={onSubmit}
        disabled={!value.trim() || isPending}
        aria-label="Отправить комментарий"
        className="p-2.5 rounded-full bg-[#F2EFEA] text-[#131316] hover:bg-white transition disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-[#F2EFEA] shadow-sm"
      >
        <FiSend className="w-4 h-4" />
      </button>
    </div>
  );
}