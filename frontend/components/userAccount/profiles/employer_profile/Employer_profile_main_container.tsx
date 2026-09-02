import {
  OverviewTab,
  ProjectsTab,
  ReviewsTab,
  SettingsTab,
} from "@/components/search_dynamic_pages/filter_search/user_profile/employer_profile/OverTabs";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import {
  Building2,
  MapPin,
  Globe,
  Users,
  Calendar,
  Star,
  Briefcase,
  Settings,
  MessageCircle,
  Edit2,
  Camera,
  CheckCircle,
  Clock,
  ExternalLink,
  Shield,
  MoreHorizontal,
  Share2,
  Bookmark,
  Zap,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface EmployerProfile {
  id: string;
  companyName: string;
  email: string;
  phone?: string;
  website?: string;
  industry: string;
  companySize: string;
  location: string;
  description: string;
  logo: string;
  coverImage?: string;
  foundedYear?: number;
  rating: number;
  reviewsCount: number;
  projectsPosted: number;
  projectsCompleted: number;
  teamMembers: number;
  isVerified: boolean;
  socialLinks?: {
    linkedin?: string;
    github?: string;
    twitter?: string;
  };
  joinedAt: string;
  activeProjects: number;
  hiring: boolean;
}

const MOCK_EMPLOYER: EmployerProfile = {
  id: "emp1",
  companyName: "TechForge Solutions",
  email: "hr@techforge.com",
  phone: "+7 (999) 123-45-67",
  website: "https://techforge.com",
  industry: "Information Technology",
  companySize: "50-200",
  location: "Москва, Россия",
  description:
    "TechForge Solutions — ведущая IT-компания, специализирующаяся на разработке высоконагруженных веб-приложений и мобильных решений. Мы создаём продукты, которые используют миллионы людей по всему миру. Наша команда — это профессионалы, которые любят своё дело и постоянно развиваются.",
  logo: "https://i.pravatar.cc/150?img=8",
  coverImage: "https://picsum.photos/1200/300",
  foundedYear: 2018,
  rating: 4.8,
  reviewsCount: 124,
  projectsPosted: 45,
  projectsCompleted: 38,
  teamMembers: 87,
  isVerified: true,
  socialLinks: {
    linkedin: "https://linkedin.com/company/techforge",
    github: "https://github.com/techforge",
    twitter: "https://twitter.com/techforge",
  },
  joinedAt: "2022-03-15T10:00:00Z",
  activeProjects: 7,
  hiring: true,
};

export const EmployerProfileMainContainer = () => {
  const [user] = useState<EmployerProfile>(MOCK_EMPLOYER);
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "overview" | "projects" | "reviews" | "settings"
  >("overview");

  const [isBookmarked, setIsBookmarked] = useState(false);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const months = [
      "янв",
      "фев",
      "мар",
      "апр",
      "мая",
      "июн",
      "июл",
      "авг",
      "сен",
      "окт",
      "ноя",
      "дек",
    ];
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  const stats = [
    {
      label: "Проектов размещено",
      value: user.projectsPosted,
      icon: Briefcase,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      label: "Завершено",
      value: user.projectsCompleted,
      icon: CheckCircle,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      label: "Активных вакансий",
      value: user.activeProjects,
      icon: Users,
      color: "text-yellow-400",
      bg: "bg-yellow-500/10",
    },
    {
      label: "Рейтинг",
      value: user.rating,
      icon: Star,
      color: "text-yellow-400",
      bg: "bg-yellow-500/10",
      suffix: "⭐",
    },
  ];

  const tabs = [
    { id: "overview", label: "Обзор", icon: Building2 },
    {
      id: "projects",
      label: "Проекты",
      icon: Briefcase,
      badge: user.projectsPosted,
    },
    {
      id: "reviews",
      label: "Отзывы",
      icon: MessageCircle,
      badge: user.reviewsCount,
    },
    { id: "settings", label: "Настройки", icon: Settings },
  ];

  return (
    <div className="min-h-screen space-y-4">
      {/* Cover Image с улучшенным overlay */}

      <div className="relative h-56 md:h-72 w-full ">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/30 to-purple-600/30 mix-blend-overlay" />
        {user.coverImage ? (
          <Image
            width={200}
            height={200}
            src={user.coverImage}
            alt="Cover"
            className="w-full h-full rounded-2xl object-cover"
            unoptimized
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-r from-blue-900/50 to-purple-900/50 flex items-center justify-center">
            <Building2 className="w-20 h-20 text-gray-600" />
            ана
          </div>
        )}
      </div>

      <div className="container mx-auto px-4   relative z-10">
        <div className="bg-gray-900/95 backdrop-blur-sm rounded-3xl border border-gray-800 shadow-2xl shadow-black/30 overflow-hidden">
          {/* Шапка профиля - улучшенная компоновка */}
          <div className="p-6 md:p-8">
            <div className="flex flex-col lg:flex-row items-start lg:items-end gap-6">
              {/* Логотип с улучшенным оформлением */}
              <div className="relative flex-shrink-0 group">
                <div className="w-28 h-28   rounded-full md:w-36 md:h-36 rounded-2xl border-4 border-gray-800 overflow-hidden bg-gray-800 shadow-xl shadow-black/30">
                  <Image
                    src={user.logo}
                    alt={user.companyName}
                    width={144}
                    height={144}
                    className="w-full h-full rounded-full object-cover"
                    unoptimized
                  />
                </div>
     
                {user.isVerified && (
                  <div className="absolute -top-1 -right-1 bg-blue-600 rounded-full p-1.5 border-2 border-gray-900 shadow-lg shadow-blue-600/30">
                    <Shield className="w-3.5 h-3.5 text-white" />
                  </div>
                )}
              </div>

              {/* Информация о компании - улучшенная типографика */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white tracking-tight">
                    {user.companyName}
                  </h1>
                  <div className="flex flex-wrap items-center gap-2">
                    {user.isVerified && (
                      <span className="flex items-center gap-1.5 px-3 py-1 text-xs font-medium bg-blue-500/20 text-blue-400 rounded-full border border-blue-500/20">
                        <Shield className="w-3 h-3" />
                        Проверено
                      </span>
                    )}
                    {user.hiring && (
                      <span className="flex items-center gap-1.5 px-3 py-1 text-xs font-medium bg-emerald-500/20 text-emerald-400 rounded-full border border-emerald-500/20 animate-pulse">
                        <Zap className="w-3 h-3" />
                        Нанимает
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-2 text-sm text-gray-400">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    {user.location}
                  </span>
                  <span className="hidden md:inline w-1 h-1 bg-gray-700 rounded-full" />
                  <span className="flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-gray-500" />
                    {user.industry}
                  </span>
                  <span className="hidden md:inline w-1 h-1 bg-gray-700 rounded-full" />
                  <span className="flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-gray-500" />
                    {user.companySize}
                  </span>
                  {user.foundedYear && (
                    <>
                      <span className="hidden md:inline w-1 h-1 bg-gray-700 rounded-full" />
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-gray-500" />с{" "}
                        {user.foundedYear}
                      </span>
                    </>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 mt-3">
                  <div className="flex items-center gap-1.5 bg-yellow-500/10 px-3 py-1 rounded-full border border-yellow-500/10">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-bold text-white">{user.rating}</span>
                    <span className="text-gray-500 text-sm">
                      ({user.reviewsCount} отзывов)
                    </span>
                  </div>
                  {user.website && (
                    <a
                      href={user.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm text-blue-400 hover:text-blue-300 transition-colors hover:underline"
                    >
                      <Globe className="w-4 h-4" />
                      {user.website
                        .replace("https://", "")
                        .replace("http://", "")}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  <span className="flex items-center gap-1.5 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />с {formatDate(user.joinedAt)}
                  </span>
                </div>
              </div>

              {/* Действия - улучшенные кнопки */}
              <div className="flex flex-col sm:flex-row gap-2 w-full lg:w-auto flex-shrink-0">
                <PrimaryButton variant="primary" className="gap-2 px-6 py-2.5">
                  <MessageCircle className="w-4 h-4" />
                  Написать
                </PrimaryButton>
              </div>
            </div>

            {/* Статистика - улучшенные карточки */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-gray-800">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className={`${stat.bg} rounded-xl p-3 text-center transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-black/20`}
                >
                  <div className="flex items-center justify-center gap-1.5">
                    <stat.icon className={`w-4 h-4 ${stat.color}`} />
                    <span className="text-lg md:text-xl font-bold text-white">
                      {typeof stat.value === "number" && stat.value % 1 === 0
                        ? stat.value
                        : stat.value.toFixed(1)}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5 font-medium">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Табы - улучшенная навигация */}
          <div className="border-t border-gray-800 px-6">
            <div className="flex overflow-x-auto gap-1 py-1 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 whitespace-nowrap relative ${
                    activeTab === tab.id
                      ? "bg-blue-600/20 text-blue-400 shadow-lg shadow-blue-600/10"
                      : "text-gray-400 hover:text-white hover:bg-gray-800/50"
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                  {tab.badge !== undefined && tab.badge > 0 && (
                    <span
                      className={`ml-1 px-2 py-0.5 text-[10px] font-bold rounded-full ${
                        activeTab === tab.id
                          ? "bg-blue-500/30 text-blue-300"
                          : "bg-gray-700 text-gray-400"
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                  {activeTab === tab.id && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-blue-400 rounded-full" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Контент с анимацией */}
          <div className="p-6 md:p-8 border-t border-gray-800">
            {activeTab === "overview" && <OverviewTab user={user} />}
            {activeTab === "projects" && (
              <ProjectsTab projectsCount={user.projectsPosted} />
            )}
            {activeTab === "reviews" && (
              <ReviewsTab
                reviewsCount={user.reviewsCount}
                rating={user.rating}
              />
            )}
            {activeTab === "settings" && <SettingsTab />}
          </div>
        </div>
      </div>
    </div>
  );
};
