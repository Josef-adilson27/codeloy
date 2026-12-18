"use client";
import { useState } from "react";
import { FiCheck, FiSearch, FiUsers, FiX } from "react-icons/fi";
import { getRoleLabel } from "@/components/dashboards/admin/constants";
import ModalWrapper from "@/components/modals/ModalWrapper";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { PrimaryInput } from "@/components/ui/inputs/PrimaryInput";
import { PrimaryTextarea } from "@/components/ui/inputs/PrimaryTextarea";
import { UserAvatar } from "@/components/ui/UserAvatar";
import { useDebounce } from "@/hooks/data/useDebounce";
import { TeamDto, TeamSearchUser } from "@/api/team/types";
import { useCreateTeam, useSearchTeamUsers } from "@/api/team/team.hooks";

interface CreateTeamModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated?: (team: TeamDto) => void;
}

export const CreateTeamModal = ({
  isOpen,
  onClose,
  onCreated,
}: CreateTeamModalProps) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [nameError, setNameError] = useState<string | undefined>();
  const [userSearch, setUserSearch] = useState("");
  const [selectedUsers, setSelectedUsers] = useState<TeamSearchUser[]>([]);

  const debouncedQuery = useDebounce(userSearch.trim(), 250);
  const { data: searchResults = [], isLoading: isSearching } =
    useSearchTeamUsers(debouncedQuery, undefined, isOpen);
  const createTeam = useCreateTeam();

  if (!isOpen) return null;

  const selectedIds = new Set(selectedUsers.map((u) => u.id));

  const toggleUser = (candidate: TeamSearchUser) => {
    setSelectedUsers((prev) =>
      prev.some((u) => u.id === candidate.id)
        ? prev.filter((u) => u.id !== candidate.id)
        : [...prev, candidate],
    );
  };

  const resetAndClose = () => {
    if (createTeam.isPending) return;
    setName("");
    setDescription("");
    setNameError(undefined);
    setUserSearch("");
    setSelectedUsers([]);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      setNameError("Минимум 2 символа");
      return;
    }
    setNameError(undefined);

    const created = await createTeam.mutateAsync({
      name: trimmedName,
      description: description.trim() || undefined,
      inviteeIds: selectedUsers.map((u) => u.id),
    });

    setName("");
    setDescription("");
    setUserSearch("");
    setSelectedUsers([]);
    onClose();
    onCreated?.(created);
  };

  return (
    <ModalWrapper
      title="Создать команду"
      desc="Соберите участников для совместной работы и общения в общем чате команды"
      icon={FiUsers}
      size="lg"
      disableClose={createTeam.isPending}
      onClose={resetAndClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <PrimaryInput
          label="Название команды *"
          placeholder="Например: Core Frontend Squad"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (nameError) setNameError(undefined);
          }}
          error={nameError}
          maxLength={80}
          fullWidth
          disabled={createTeam.isPending}
          className="w-full px-3.5"
        />

        <PrimaryTextarea
          label="Описание"
          placeholder="Кратко опишите цель команды или направление работы..."
          rows={3}
          maxLength={500}
          showCharCount
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={createTeam.isPending}
        />

        {/* Выбор участников для приглашения при создании */}
        <div className="space-y-2.5 pt-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-medium text-gray-300">
              Пригласить участников сразу
            </span>
            {selectedUsers.length > 0 && (
              <span className="text-xs text-blue-300 tabular-nums">
                Выбрано: {selectedUsers.length}
              </span>
            )}
          </div>

          {selectedUsers.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {selectedUsers.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => toggleUser(u)}
                  disabled={createTeam.isPending}
                  className="inline-flex items-center gap-1.5 pl-1.5 pr-2 py-1 rounded-lg bg-blue-500/15 border border-blue-500/30 text-xs text-blue-200 hover:bg-blue-500/25 transition cursor-pointer"
                >
                  <UserAvatar
                    src={u.avatar}
                    name={u.name}
                    size={20}
                    className="w-5 h-5"
                  />
                  <span className="max-w-[140px] truncate">{u.name}</span>
                  <FiX className="w-3 h-3 shrink-0" />
                </button>
              ))}
            </div>
          )}

          <PrimaryInput
            placeholder="Поиск пользователя по имени или специализации..."
            value={userSearch}
            onChange={(e) => setUserSearch(e.target.value)}
            startIcon={<FiSearch className="w-4 h-4" />}
            endIcon={userSearch ? <FiX className="w-4 h-4" /> : undefined}
            onEndIconClick={() => setUserSearch("")}
            fullWidth
            disabled={createTeam.isPending}
            className="w-full pr-9"
          />

          <div className="max-h-48 overflow-y-auto custom-scroll rounded-xl border border-gray-800 bg-gray-950/50 divide-y divide-gray-800/70">
            {isSearching ? (
              <div className="p-3 text-xs text-gray-400">
                Поиск пользователей...
              </div>
            ) : searchResults.length === 0 ? (
              <div className="p-3 text-xs text-gray-500">
                Пользователи не найдены
              </div>
            ) : (
              searchResults.map((candidate) => {
                const isSelected = selectedIds.has(candidate.id);
                const roleLabel = getRoleLabel(candidate.role);
                return (
                  <button
                    key={candidate.id}
                    type="button"
                    onClick={() => toggleUser(candidate)}
                    disabled={createTeam.isPending}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2 text-left transition cursor-pointer ${
                      isSelected
                        ? "bg-blue-500/10"
                        : "hover:bg-gray-800/50"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <UserAvatar
                        src={candidate.avatar}
                        name={candidate.name}
                        size={32}
                        className="w-8 h-8 border border-gray-700"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white truncate">
                          {candidate.name}
                        </p>
                        <p className="text-xs text-gray-400 truncate">
                          {roleLabel}
                          {candidate.specialization
                            ? ` · ${candidate.specialization}`
                            : ""}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`w-5 h-5 rounded flex items-center justify-center border shrink-0 transition ${
                        isSelected
                          ? "bg-blue-600 border-blue-500 text-white"
                          : "border-gray-600 text-transparent"
                      }`}
                    >
                      <FiCheck className="w-3.5 h-3.5" />
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>

        <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-2">
          <PrimaryButton
            type="button"
            variant="gray_800"
            fullWidth
            onClick={resetAndClose}
            disabled={createTeam.isPending}
          >
            Отмена
          </PrimaryButton>
          <PrimaryButton
            type="submit"
            variant="primary"
            fullWidth
            loading={createTeam.isPending}
            disabled={createTeam.isPending}
          >
            <FiUsers className="w-4 h-4" />
            <span>Создать команду</span>
          </PrimaryButton>
        </div>
      </form>
    </ModalWrapper>
  );
};
