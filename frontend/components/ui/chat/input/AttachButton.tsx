interface AttachButtonProps {
  title: string;
  disabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

export const AttachButton = ({
  title,
  disabled,
  onClick,
  children,
}: AttachButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    title={title}
    aria-label={title}
    className="
      flex h-9 w-9 shrink-0 items-center justify-center rounded-lg
      text-gray-400 transition
      hover:bg-gray-700/50 hover:text-white
      disabled:cursor-not-allowed disabled:opacity-50
      disabled:hover:bg-transparent disabled:hover:text-gray-400
    "
  >
    {children}
  </button>
);
