"use client";

import { useMemo, useState } from "react";
import {
  FiAlertCircle,
  FiCalendar,
  FiCheckCircle,
  FiChevronLeft,
  FiChevronRight,
  FiClock,
  FiUser,
  FiUsers,
} from "react-icons/fi";
import type { Task } from "@/api/taskboard/types";
import PrimaryComboBox, {
  type Option,
} from "@/components/ui/selects/PrimaryComboBox";
import { UserAvatar } from "@/components/ui/UserAvatar";
import { statusConfig } from "../../taskCard/card.config";
import type { TaskboardMember } from "../types";
import { WorkloadCalendar } from "./WorkloadCalendar";
import { MemberWorkloadSection } from "./MemberWorkloadSection";
import { WorkloadSummary } from "./WorkloadSummary";
import { WorkloadToolbar } from "./WorkloadToolbar";

const WEEKDAYS_RU = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

const MONTH_NAMES_RU = [
  "Январь",
  "Февраль",
  "Март",
  "Апрель",
  "Май",
  "Июнь",
  "Июль",
  "Август",
  "Сентябрь",
  "Октябрь",
  "Ноябрь",
  "Декабрь",
];

const toDateKey = (date: Date): string => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

const getRoleLabel = (role?: string): string => {
  switch (role) {
    case "TEAMLEAD":
      return "Тимлид";
    case "MENTOR":
      return "Ментор";
    case "DEVELOPER":
      return "Разработчик";
    default:
      return "Участник";
  }
};

interface MemberWorkloadRow {
  userId: string;
  name: string;
  avatar?: string | null;
  role?: string;
  completed: number;
  inProgress: number;
  review: number;
  todo: number;
  backlog: number;
  overdue: number;
  totalActive: number;
  totalAll: number;
  estimatedHours: number;
}

interface DayCalendarEntry {
  dueTasks: Task[];
  completedTasks: Task[];
}

interface WorkloadTrackerTabProps {
  tasks: Task[];
  members: TaskboardMember[];
}

export const WorkloadTrackerTab = ({
  tasks,
  members,
}: WorkloadTrackerTabProps) => {
  const today = useMemo(() => new Date(), []);
  const todayKey = useMemo(() => toDateKey(today), [today]);

  const [selectedMemberId, setSelectedMemberId] = useState<string>("ALL");
  const [calendarMonth, setCalendarMonth] = useState<Date>(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [selectedDayKey, setSelectedDayKey] = useState<string>(todayKey);

  const memberOptions = useMemo<Option[]>(() => {
    const options: Option[] = [
      {
        value: "ALL",
        label: "Вся команда",
        icon: <FiUsers className="w-3.5 h-3.5 text-gray-400 shrink-0" />,
      },
      {
        value: "UNASSIGNED",
        label: "Без исполнителя",
        icon: <FiUser className="w-3.5 h-3.5 text-amber-400 shrink-0" />,
      },
    ];
    const seen = new Set<string>();
    for (const m of members) {
      if (!m.userId || seen.has(m.userId)) continue;
      seen.add(m.userId);
      options.push({
        value: m.userId,
        label: m.name,
        icon: (
          <UserAvatar
            src={m.avatar ?? undefined}
            name={m.name}
            size={16}
            className="w-4 h-4 shrink-0"
          />
        ),
      });
    }
    return options;
  }, [members]);

  const filteredTasks = useMemo(() => {
    if (selectedMemberId === "ALL") return tasks;
    if (selectedMemberId === "UNASSIGNED") {
      return tasks.filter((t) => !t.assignee?.user?.id);
    }
    return tasks.filter((t) => t.assignee?.user?.id === selectedMemberId);
  }, [tasks, selectedMemberId]);

  const memberRows = useMemo<MemberWorkloadRow[]>(() => {
    const map = new Map<string, MemberWorkloadRow>();

    for (const m of members) {
      if (!m.userId) continue;
      map.set(m.userId, {
        userId: m.userId,
        name: m.name,
        avatar: m.avatar,
        role: m.role,
        completed: 0,
        inProgress: 0,
        review: 0,
        todo: 0,
        backlog: 0,
        overdue: 0,
        totalActive: 0,
        totalAll: 0,
        estimatedHours: 0,
      });
    }

    for (const task of tasks) {
      const uid = task.assignee?.user?.id;
      if (!uid) continue;

      let row = map.get(uid);
      if (!row) {
        row = {
          userId: uid,
          name: task.assignee?.user.name ?? "Участник",
          avatar: task.assignee?.user.avatar,
          completed: 0,
          inProgress: 0,
          review: 0,
          todo: 0,
          backlog: 0,
          overdue: 0,
          totalActive: 0,
          totalAll: 0,
          estimatedHours: 0,
        };
        map.set(uid, row);
      }

      row.totalAll += 1;
      if (typeof task.estimatedHours === "number") {
        row.estimatedHours += task.estimatedHours;
      }

      if (task.status === "COMPLETED") {
        row.completed += 1;
      } else {
        row.totalActive += 1;
        if (task.isOverdue || task.status === "OVERDUE") {
          row.overdue += 1;
        }
        if (task.status === "IN_PROGRESS") row.inProgress += 1;
        else if (task.status === "REVIEW") row.review += 1;
        else if (task.status === "TODO") row.todo += 1;
        else if (task.status === "BACKLOG") row.backlog += 1;
      }
    }

    const list = Array.from(map.values()).sort(
      (a, b) =>
        b.totalActive - a.totalActive ||
        b.completed - a.completed ||
        a.name.localeCompare(b.name, "ru"),
    );

    if (selectedMemberId !== "ALL" && selectedMemberId !== "UNASSIGNED") {
      return list.filter((row) => row.userId === selectedMemberId);
    }

    return list;
  }, [members, tasks, selectedMemberId]);

  const summary = useMemo(() => {
    let completed = 0;
    let inProgress = 0;
    let review = 0;
    let overdue = 0;
    let unassigned = 0;
    let hours = 0;

    for (const task of filteredTasks) {
      if (typeof task.estimatedHours === "number") hours += task.estimatedHours;
      if (!task.assignee?.user?.id && task.status !== "COMPLETED") {
        unassigned += 1;
      }
      if (task.status === "COMPLETED") {
        completed += 1;
      } else {
        if (task.status === "IN_PROGRESS") inProgress += 1;
        if (task.status === "REVIEW") review += 1;
        if (task.isOverdue || task.status === "OVERDUE") overdue += 1;
      }
    }

    return { completed, inProgress, review, overdue, unassigned, hours };
  }, [filteredTasks]);

  // Индекс задач по датам для календаря
  const calendarIndex = useMemo(() => {
    const map = new Map<string, DayCalendarEntry>();
    const ensure = (key: string) => {
      let entry = map.get(key);
      if (!entry) {
        entry = { dueTasks: [], completedTasks: [] };
        map.set(key, entry);
      }
      return entry;
    };

    for (const task of filteredTasks) {
      if (task.dueDate) {
        const d = new Date(task.dueDate);
        if (!Number.isNaN(d.getTime())) {
          ensure(toDateKey(d)).dueTasks.push(task);
        }
      }
      if (task.completedAt) {
        const c = new Date(task.completedAt);
        if (!Number.isNaN(c.getTime())) {
          ensure(toDateKey(c)).completedTasks.push(task);
        }
      }
    }
    return map;
  }, [filteredTasks]);

  const calendarCells = useMemo(() => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Понедельник = 0 ... Воскресенье = 6
    const startOffset = (firstDay.getDay() + 6) % 7;
    const totalSlots = Math.ceil((startOffset + daysInMonth) / 7) * 7;

    const cells: Array<{
      dateKey: string;
      day: number;
      inCurrentMonth: boolean;
    }> = [];

    for (let i = 0; i < totalSlots; i++) {
      const cellDate = new Date(year, month, 1 + i - startOffset);
      cells.push({
        dateKey: toDateKey(cellDate),
        day: cellDate.getDate(),
        inCurrentMonth: cellDate.getMonth() === month,
      });
    }

    return cells;
  }, [calendarMonth]);

  const selectedDayEntry = calendarIndex.get(selectedDayKey) ?? {
    dueTasks: [],
    completedTasks: [],
  };

  const formattedSelectedDay = useMemo(() => {
    const [y, m, d] = selectedDayKey.split("-").map(Number);
    if (!y || !m || !d) return selectedDayKey;
    return new Date(y, m - 1, d).toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }, [selectedDayKey]);

  const shiftMonth = (delta: number) => {
    setCalendarMonth(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1),
    );
  };

  const goToToday = () => {
    setCalendarMonth(new Date(today.getFullYear(), today.getMonth(), 1));
    setSelectedDayKey(todayKey);
  };

  const maxLoad = useMemo(
    () => Math.max(1, ...memberRows.map((r) => r.totalAll)),
    [memberRows],
  );

  return (
    <div className="p-5 max-sm:p-3 space-y-6">
      <WorkloadToolbar
        memberOptions={memberOptions}
        selectedMemberId={selectedMemberId}
        onMemberChange={setSelectedMemberId}
      />

      <WorkloadSummary summary={summary} />

      <div className="grid grid-cols-1 xl:grid-cols-[1.05fr_1.15fr] gap-5">
        <MemberWorkloadSection
          memberRows={memberRows}
          maxLoad={maxLoad}
          selectedMemberId={selectedMemberId}
          unassignedCount={filteredTasks.length}
        />

        <WorkloadCalendar
          calendarMonth={calendarMonth}
          calendarCells={calendarCells}
          calendarIndex={calendarIndex}
          todayKey={todayKey}
          selectedDayKey={selectedDayKey}
          selectedDayEntry={selectedDayEntry}
          formattedSelectedDay={formattedSelectedDay}
          onGoToToday={goToToday}
          onShiftMonth={shiftMonth}
          onSelectDay={setSelectedDayKey}
        />
      </div>
    </div>
  );
};
