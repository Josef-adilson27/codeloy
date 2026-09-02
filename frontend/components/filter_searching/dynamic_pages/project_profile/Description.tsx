"use client";

import { useState } from "react";
import { FaChevronDown } from "react-icons/fa6";

interface AboutSectionProps {
  bio?: string;
  maxLines?: number; // сколько строк показывать в свёрнутом виде
}

const text = `Разработчик с опытом создания веб-приложений. Специализируюсь на фронтенд-разработке, 
  создаю современные и адаптивные интерфейсы. азработчик с опытом создания веб-приложений.
   Специализируюсь на фронтенд-разработке, создаю современные и адаптивные интерфейсы азработчик с 
   опытом создания веб-приложений. Специализируюсь на фронтенд-разработке, создаю современные и адаптивные интерфейсыазработчик с опытом создания веб-приложений. Специализируюсь на фронтенд-разработке, 
   создаю современные и адаптивные интерфейсыазработчик с опытом создания веб-приложений. 
   Специализируюсь на азработчик с опытом создания веб-приложений. 
   Специализируюсь на фронтенд-разработке, создаю современные и адаптивные интерфейсыазработчик с
    опытом создания веб-приложений. Специализируюсь на фронтенд-разработке, создаю современные и 
    адаптивные интерфейсыазработчик с опытом создания веб-приложений. Специализируюсь на 
    фронтенд-разработке, создаю современные и адаптивные интерфейсыазработчик с опытом создания
     веб-приложений. Специализируюсь на фронтенд-разработке, создаю современные и адаптивные 
     интерфейсыазработчик с опытом создания веб-приложений. Специализируюсь на фронтенд-разработке,
      создаю современные и адаптивные интерфейсы фронтенд-разработке, создаю современные и адаптивные
       интерфейсы Увлекаюсь изучением новых технологий и подходов в веб-разработке. В свободное время 
       занимаюсь open-source проектами и участвую в хакатонах. Имею опыт работы в команде и
       самостоятельной разработке проектов с нуля. Постоянно совершенствую свои навыки и слежу
  за трендами в IT-индустрии.`;

export const PriojectDescription = ({
  bio = text,
  maxLines = 4,
}: AboutSectionProps) => {
  const [expanded, setExpanded] = useState(false);

  if (!bio) return null;

  // грубая эвристика: длинный текст почти наверняка не влезет в maxLines строк
  const isLong = bio.length > 260;

  return (
    <div className="relative card-primary p-6 sm:p-8 overflow-hidden">
      <div className="relative flex items-center gap-2 mb-4">
        <span className="w-1 h-5 rounded-full bg-gray-500/70" />
        <h2 className="text-white font-semibold text-base sm:text-lg">
          О проекте
        </h2>
      </div>

      <p
        className="relative text-gray-400 font-mono   max-sm:text-sm "
        style={
          !expanded && isLong
            ? {
                display: "-webkit-box",
                WebkitLineClamp: maxLines,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }
            : undefined
        }
      >
        {bio}
      </p>

      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="relative mt-3 flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors"
        >
          {expanded ? "Свернуть" : "Читать полностью"}
          <FaChevronDown
            className={`w-4 h-4 transition-transform ${
              expanded ? "rotate-180" : ""
            }`}
          />
        </button>
      )}
    </div>
  );
};
