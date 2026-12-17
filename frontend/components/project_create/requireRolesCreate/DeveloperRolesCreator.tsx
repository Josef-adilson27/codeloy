"use client";
import { useEffect, useRef, useState } from "react";
import { FiCode, FiUsers } from "react-icons/fi";
import { DeveloperRoleReqiuredForProject } from "@/api/project/types";
import { RoleForm, FormDataState } from "./RoleForm";
import { RoleSummaryCard } from "./RoleSummaryCard";

interface DeveloperRolesCreatorProps {
  initialRoles?: DeveloperRoleReqiuredForProject[];
  onSave: (roles: DeveloperRoleReqiuredForProject[]) => void;
}

const INITIAL_FORM_DATA: FormDataState = {
  position: "FRONTEND_DEVELOPER",
  level: "MIDDLE",
  techStack: [],
  count: 1,
  filledCount: 0,
  requirements: "",
};

const generateId = () =>
  typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2, 11);

const pluralizeRoles = (count: number) => {
  if (count % 10 === 1 && count % 100 !== 11) return "роль";
  if ([2, 3, 4].includes(count % 10) && ![12, 13, 14].includes(count % 100)) {
    return "роли";
  }
  return "ролей";
};

const serializeInitialRoles = (roles?: DeveloperRoleReqiuredForProject[]) =>
  JSON.stringify(
    (roles ?? []).map((r) => ({
      id: r.id,
      position: r.position,
      level: r.level,
      techStack: r.techStack ?? [],
      count: r.count,
      filledCount: r.filledCount ?? 0,
      requirements: r.requirements ?? "",
    })),
  );

export const DeveloperRolesCreator = ({
  initialRoles,
  onSave,
}: DeveloperRolesCreatorProps) => {
  const [roles, setRoles] = useState<DeveloperRoleReqiuredForProject[]>(
    () =>
      initialRoles?.map((r) => ({
        ...r,
        requirements: r.requirements ?? "",
      })) ?? [],
  );
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formKey, setFormKey] = useState(0);
  const [formDefaults, setFormDefaults] =
    useState<FormDataState>(INITIAL_FORM_DATA);
  const lastInitialSnapshotRef = useRef<string>(
    serializeInitialRoles(initialRoles),
  );

  useEffect(() => {
    if (!initialRoles) return;
    const nextSnapshot = serializeInitialRoles(initialRoles);
    if (nextSnapshot === lastInitialSnapshotRef.current) return;
    lastInitialSnapshotRef.current = nextSnapshot;
    setRoles(
      initialRoles.map((r) => ({
        ...r,
        requirements: r.requirements ?? "",
      })),
    );
  }, [initialRoles]);

  const resetForm = () => {
    setFormDefaults(INITIAL_FORM_DATA);
    setEditingId(null);
    setFormKey((prev) => prev + 1);
  };

  const handleSave = (data: FormDataState) => {
    const updatedRoles = editingId
      ? roles.map((r) =>
          r.id === editingId
            ? {
                ...r,
                position: data.position,
                level: data.level,
                techStack: data.techStack,
                count: data.count,
                filledCount: r.filledCount ?? 0,
                requirements: data.requirements,
              }
            : r,
        )
      : [...roles, { id: generateId(), ...data }];

    setRoles(updatedRoles);
    onSave(updatedRoles);
    resetForm();
  };

  const handleEdit = (id: string) => {
    const role = roles.find((r) => r.id === id);
    if (!role) return;
    setFormDefaults({
      position: role.position,
      level: role.level,
      techStack: role.techStack,
      count: role.count,
      filledCount: role.filledCount ?? 0,
      requirements: role.requirements ?? "",
    });
    setEditingId(id);
    setFormKey((prev) => prev + 1);
  };

  const handleDelete = (id: string) => {
    const updatedRoles = roles.filter((r) => r.id !== id);
    setRoles(updatedRoles);
    onSave(updatedRoles);
    if (editingId === id) {
      resetForm();
    }
  };

  const totalSeats = roles.reduce((sum, r) => sum + r.count, 0);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-blue-500/10 rounded-lg">
            <FiUsers className="w-4 h-4 text-blue-400" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">
              {editingId ? "Редактирование роли" : "Добавление роли в команду"}
            </h3>
            <p className="text-xs text-gray-400 tabular-nums">
              {roles.length === 0
                ? "Добавьте хотя бы одну позицию для набора участников"
                : `${roles.length} ${pluralizeRoles(roles.length)} · ${totalSeats} мест`}
            </p>
          </div>
        </div>
      </div>

      <RoleForm
        key={formKey}
        defaultValues={formDefaults}
        isEditing={!!editingId}
        onSave={handleSave}
        onCancel={resetForm}
      />

      {roles.length > 0 && (
        <div className="space-y-3 pt-1">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-medium uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
              <FiCode className="w-3.5 h-3.5" />
              Список ролей проекта
            </h4>
            <span className="text-xs text-gray-400 tabular-nums">
              Всего мест: {totalSeats}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {roles.map((role) => (
              <RoleSummaryCard
                key={role.id}
                role={role}
                isEditing={editingId === role.id}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
