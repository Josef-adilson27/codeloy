import { Vacancy } from "@/types/vacancy";
import { FiMessageCircle } from "react-icons/fi";


type ContactPersonProps = {
  contact: Vacancy['contactPerson'];
};

export const ContactPerson = ({ contact }: ContactPersonProps) => {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <img
          src={contact.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'}
          alt={contact.name}
          className="w-10 h-10 rounded-full object-cover border border-gray-600"
        />
        <div>
          <p className="text-white font-medium text-sm">{contact.name}</p>
          <p className="text-gray-400 text-xs">{contact.position}</p>
          <p className="text-gray-500 text-xs">{contact.email}</p>
        </div>
      </div>
      <div className="flex gap-2">
        <button className="px-4 py-1.5 bg-gray-700/50 hover:bg-gray-700 text-gray-300 rounded-lg transition text-sm flex items-center gap-1.5">
          <FiMessageCircle className="w-3.5 h-3.5" />
          Написать
        </button>
      </div>
    </div>
  );
};