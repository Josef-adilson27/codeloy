import { FiCheckCircle } from "react-icons/fi";


type BenefitsProps = {
  items: string[];
};

export const Benefits = ({ items }: BenefitsProps) => {
  return (
    <div>
      <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-2">
        Мы предлагаем
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {items.map((benefit, i) => (
          <div key={i} className="flex items-center gap-2 text-sm text-gray-300">
            <FiCheckCircle className="w-4 h-4 text-green-400" />
            {benefit}
          </div>
        ))}
      </div>
    </div>
  );
};