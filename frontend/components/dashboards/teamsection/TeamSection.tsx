"use client";
import TeamleadCard from "./TeamleadCard";
import DevelopersSection from "./DevelopersSection";
import MentorsSection from "./MentorsSection";
import EmptyState from "./EmptyState";
import { useAppUserData } from "@/contexts/AppUserDataContext";


export function TeamSection() {
  const { activeProject } = useAppUserData();

  if (!activeProject) {
    return null;
  }

  const activeProjectParticipants = activeProject.participants;

  const developers = activeProjectParticipants.filter(
    (p) => p.role == "DEVELOPER"
  );
  console.log(developers);
  const mentors = activeProjectParticipants.filter((p) => p.role == "MENTOR");
  const teamlead = activeProjectParticipants.find((p) => p.role == "TEAMLEAD");

  return (
    <div className="card-primary rounded-xl overflow-hidden shadow-sm mb-8">
      {/* Заголовок */}
      <div className="px-5 py-4 border-b border-gray-800 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-white">Команда проекта</h3>
          <p className="text-xs text-gray-500 mt-0.5">
            {activeProjectParticipants.length}{" "}
            {getDeclension(
              activeProjectParticipants.length,
              "участник",
              "участника",
              "участников",
            )}
          </p>
        </div>
      </div>

      {/* Список участников */}
      <div className="p-5 space-y-5">
        {/* Тимлид */}
        {teamlead && <TeamleadCard teamlead={teamlead} />}

        {/* Разработчики */}
        {developers.length > 0 ? (
          <DevelopersSection developers={developers} />
        ) : (
          <EmptyState />
        )}

        {/* Менторы */}
        {mentors.length > 0 && <MentorsSection mentors={mentors} />}
      </div>
    </div>
  );
}

// ===================================================

// Вспомогательная функция для склонения слов
function getDeclension(
  count: number,
  one: string,
  two: string,
  five: string,
): string {
  const n = Math.abs(count);
  const lastDigit = n % 10;
  const lastTwoDigits = n % 100;

  if (lastTwoDigits >= 11 && lastTwoDigits <= 19) {
    return five;
  }
  if (lastDigit === 1) {
    return one;
  }
  if (lastDigit >= 2 && lastDigit <= 4) {
    return two;
  }
  return five;
}
