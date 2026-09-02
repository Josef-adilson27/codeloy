import { FaCode } from "react-icons/fa";
import { FaBriefcase, FaCalendar, FaHeart, FaLightbulb, FaUser } from "react-icons/fa6";
import { FiTarget, FiTrendingUp } from "react-icons/fi";


export const CRITERIA_LIST = [
  {
    id: "communication",
    label: "Коммуникабельность",
    description: "Умение общаться в команде, аргументировать свою позицию",
    icon: <FaUser className="w-4 h-4" />,
  },
  {
    id: "technical",
    label: "Знание технологий",
    description: "Владение стеком технологий проекта, качество кода",
    icon: <FaCode className="w-4 h-4" />,
  },
  {
    id: "motivation",
    label: "Мотивация",
    description: "Инициативность, желание развиваться",
    icon: <FiTarget className="w-4 h-4" />,
  },
  {
    id: "learning",
    label: "Обучаемость",
    description: "Скорость освоения нового материала",
    icon: <FaLightbulb className="w-4 h-4" />,
  },
  {
    id: "independence",
    label: "Самостоятельность",
    description: "Способность решать задачи без постоянного контроля",
    icon: <FiTrendingUp className="w-4 h-4" />,
  },
  {
    id: "responsibility",
    label: "Ответственность",
    description: "Соблюдение дедлайнов, качество выполнения задач",
    icon: <FaCalendar className="w-4 h-4" />,
  },
  {
    id: "teamwork",
    label: "Работа в команде",
    description: "Поддержка коллег, участие в обсуждениях",
    icon: <FaHeart className="w-4 h-4" />,
  },
  {
    id: "problem_solving",
    label: "Решение проблем",
    description: "Умение находить нестандартные решения",
    icon: <FaBriefcase className="w-4 h-4" />,
  },
];
