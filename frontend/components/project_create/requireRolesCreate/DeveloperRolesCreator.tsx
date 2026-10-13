import { useState } from "react";
import { FiUsers, FiCode } from "react-icons/fi";
import { RoleForm, FormDataState } from "./RoleForm";
import { RoleSummaryCard } from "./RoleSummaryCard";
import { DeveloperRoleReqiuredForProject } from "@/api/project/types";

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

const generateId = () => Math.random().toString(36).substr(2, 9);

export const DeveloperRolesCreator = ({
  onSave,
}: DeveloperRolesCreatorProps) => {
  const [roles, setRoles] = useState<DeveloperRoleReqiuredForProject[]>([]);
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [formKey, setFormKey] = useState(0);
  const [formDefaults, setFormDefaults] =
    useState<FormDataState>(INITIAL_FORM_DATA);

  const resetForm = () => {
    setFormDefaults(INITIAL_FORM_DATA);
    setIsEditing(null);
    setFormKey((prev) => prev + 1);
  };

  const handleSave = (data: FormDataState) => {
    let updatedRoles: DeveloperRoleReqiuredForProject[];

    if (isEditing) {
      updatedRoles = roles.map((r) =>
        r.id === isEditing
          ? {
              ...r,
              role: data.position,
              level: data.level,
              techStack: data.techStack,
              count: data.count,
              requirements: data.requirements,
            }
          : r,
      );
    } else {
      const newRole: DeveloperRoleReqiuredForProject = {
        id: generateId(),
        ...data,
      };
      updatedRoles = [...roles, newRole];
    }

    setRoles(updatedRoles);
    onSave(updatedRoles);
    resetForm();
  };

  const handleEdit = (id: string) => {
    const role = roles.find((r) => r.id === id);
    if (role) {
      setFormDefaults({
        position: role.position,
        level: role.level,
        techStack: role.techStack,
        count: role.count,
        filledCount: 0,
        requirements: role.requirements,
      });
      setIsEditing(id);
    }
    setFormKey((prev) => prev + 1);
  };

  const handleDelete = (id: string) => {
    if (confirm("Удалить эту роль?")) {
      setRoles((prev) => prev.filter((r) => r.id !== id));
    }
    onSave(roles);
  };

  const handleCancel = () => {
    resetForm();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-500/10 rounded-lg">
            <FiUsers className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">
              {isEditing ? "Редактирование роли" : "Создание роли"}
            </h2>
            <p className="text-xs text-gray-500">
              {roles.length} {roles.length === 1 ? "роль" : "роли"} создано
            </p>
          </div>
        </div>
      </div>

      <RoleForm
        key={formKey}
        defaultValues={formDefaults}
        isEditing={!!isEditing}
        onSave={handleSave}
        onCancel={handleCancel}
      />

      {roles.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-gray-400 flex items-center gap-2">
              <FiCode className="w-4 h-4" />
              Созданные роли
            </h3>
            <span className="text-xs text-gray-500">
              {roles.reduce((sum, r) => sum + r.count, 0)} разработчиков
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {roles.map((role) => (
              <RoleSummaryCard
                key={role.id}
                role={role}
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
