import Link from "next/link";

function EmptyState({ onInvite }: { onInvite?: () => void }) {
  return (
    <div className="text-center py-8 text-gray-500">
      <p>В команде пока нет участников</p>
      Зайдите на профили участников и
      {" "}
      <Link href="/profile/search" className="text-blue-500">
        Пригласите
      </Link>
    </div>
  );
}
export default EmptyState;
