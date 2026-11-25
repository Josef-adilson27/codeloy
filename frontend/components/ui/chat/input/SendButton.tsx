import { FiSend } from "react-icons/fi";

interface SendButtonProps {
  canSend: boolean | null;
  isSending: boolean;
  onSend: () => void;
}

export const SendButton = ({ canSend, isSending, onSend }: SendButtonProps) => (
  <button
    type="button"
    onClick={onSend}
    disabled={!canSend}
    title="Отправить"
    aria-label="Отправить"
    className="
      flex h-full w-12 shrink-0 items-center justify-center rounded-lg
      bg-blue-600 text-white transition
      hover:bg-blue-700
      disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-blue-600
    "
  >
    {isSending ? (
      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
    ) : (
      <FiSend className="w-4 h-4" />
    )}
  </button>
);
