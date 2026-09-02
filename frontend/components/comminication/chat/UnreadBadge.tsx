// components/chat/UnreadBadge.tsx
interface UnreadBadgeProps {
  count: number;
}

export const UnreadBadge = ({ count }: UnreadBadgeProps) => {
  if (count === 0) return null;
  return (
    <span className="min-w-[18px] h-[18px] px-1 bg-red-500 rounded-full text-white text-[10px] font-medium flex items-center justify-center">
      {count > 99 ? '99+' : count}
    </span>
  );
};