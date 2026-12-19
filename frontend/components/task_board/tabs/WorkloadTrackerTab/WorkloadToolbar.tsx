import PrimaryComboBox, { Option } from "@/components/ui/selects/PrimaryComboBox";


interface WorkloadToolbarProps {
  memberOptions: Option[];
  selectedMemberId: string;
  onMemberChange: (memberId: string) => void;
}

export const WorkloadToolbar = ({
  memberOptions,
  selectedMemberId,
  onMemberChange,
}: WorkloadToolbarProps) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <h3 className="text-base font-semibold text-white">
          Трекер нагрузки команды
        </h3>

        <p className="text-xs text-gray-400">
          Распределение выполненных и текущих задач по участникам и календарю
          дедлайнов
        </p>
      </div>

      <div className="w-full sm:w-64 shrink-0">
        <PrimaryComboBox
          fieldName="member"
          data={memberOptions}
          value={{ member: selectedMemberId }}
          onChange={(patch) =>
            onMemberChange(String(patch.member || "ALL"))
          }
          placeholder="Вся команда"
        />
      </div>
    </div>
  );
};