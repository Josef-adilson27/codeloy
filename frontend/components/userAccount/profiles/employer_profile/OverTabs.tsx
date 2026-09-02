import { Award, Bell, Briefcase, Building2, ChevronRight, CreditCard, Eye, FileText, Globe, LogOut, Mail, Phone, Settings, Share2, Shield, Star, TrendingUp, UserCog, Users } from "lucide-react";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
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

 export const OverviewTab = ({ user }: { user: EmployerProfile }) => (
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
    {/* Основная информация */}
    <div className="lg:col-span-2 space-y-6">
      <div className="bg-gray-800/30 rounded-2xl p-6 border border-gray-800/50">
        <h3 className="text-white font-semibold text-lg mb-3 flex items-center gap-2">
          <Building2 className="w-5 h-5 text-blue-400" />О компании
        </h3>
        <p className="text-gray-400 leading-relaxed text-sm md:text-base">
          {user.description}
        </p>
      </div>

      {/* Контакты и соцсети */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gray-800/30 rounded-2xl p-5 border border-gray-800/50">
          <h4 className="text-sm font-medium text-gray-400 mb-4 flex items-center gap-2">
            <Mail className="w-4 h-4" />
            Контакты
          </h4>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-3 text-gray-300 hover:bg-gray-700/30 p-2 rounded-lg transition-colors">
              <div className="p-1.5 bg-gray-700/50 rounded-lg">
                <Mail className="w-4 h-4 text-gray-400" />
              </div>
              <span>{user.email}</span>
            </div>
            {user.phone && (
              <div className="flex items-center gap-3 text-gray-300 hover:bg-gray-700/30 p-2 rounded-lg transition-colors">
                <div className="p-1.5 bg-gray-700/50 rounded-lg">
                  <Phone className="w-4 h-4 text-gray-400" />
                </div>
                <span>{user.phone}</span>
              </div>
            )}
            {user.website && (
              <div className="flex items-center gap-3 text-gray-300 hover:bg-gray-700/30 p-2 rounded-lg transition-colors">
                <div className="p-1.5 bg-gray-700/50 rounded-lg">
                  <Globe className="w-4 h-4 text-gray-400" />
                </div>
                <a
                  href={user.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 transition-colors hover:underline"
                >
                  {user.website.replace("https://", "").replace("http://", "")}
                </a>
              </div>
            )}
          </div>
        </div>

        {user.socialLinks && Object.values(user.socialLinks).some(Boolean) && (
          <div className="bg-gray-800/30 rounded-2xl p-5 border border-gray-800/50">
            <h4 className="text-sm font-medium text-gray-400 mb-4 flex items-center gap-2">
              <Share2 className="w-4 h-4" />
              Социальные сети
            </h4>
            <div className="flex flex-wrap gap-3">
              {user.socialLinks.linkedin && (
                <a
                  href={user.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-gray-700/50 rounded-xl hover:bg-gray-600/50 transition-all duration-200 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/10 group"
                >
                  Linkedin
                </a>
              )}
              {user.socialLinks.github && (
                <a
                  href={user.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-gray-700/50 rounded-xl hover:bg-gray-600/50 transition-all duration-200 hover:scale-110 hover:shadow-lg hover:shadow-gray-500/10 group"
                >
                  Github
                </a>
              )}
              {user.socialLinks.twitter && (
                <a
                  href={user.socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-gray-700/50 rounded-xl hover:bg-gray-600/50 transition-all duration-200 hover:scale-110 hover:shadow-lg hover:shadow-blue-400/10 group"
                >
                  Twitter
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>

    {/* Боковая панель - достижения и статус */}
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-blue-600/10 to-purple-600/10 rounded-2xl p-5 border border-blue-500/10">
        <div className="flex items-center gap-2 text-blue-400 mb-3">
          <Award className="w-5 h-5" />
          <span className="font-medium text-sm">Достижения</span>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between p-2 bg-gray-800/30 rounded-lg">
            <span className="text-gray-400">Топ-работодатель</span>
            <span className="text-emerald-400 text-xs font-medium">★ 2024</span>
          </div>
          <div className="flex items-center justify-between p-2 bg-gray-800/30 rounded-lg">
            <span className="text-gray-400">Проектов выполнено</span>
            <span className="text-white font-medium">
              {user.projectsCompleted}
            </span>
          </div>
          <div className="flex items-center justify-between p-2 bg-gray-800/30 rounded-lg">
            <span className="text-gray-400">Команда</span>
            <span className="text-white font-medium">
              {user.teamMembers} чел.
            </span>
          </div>
        </div>
      </div>

      <div className="bg-gray-800/30 rounded-2xl p-5 border border-gray-800/50">
        <div className="flex items-center gap-2 text-gray-400 mb-3">
          <TrendingUp className="w-5 h-5" />
          <span className="font-medium text-sm">Статистика</span>
        </div>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-500">Заполненность профиля</span>
              <span className="text-white font-medium">92%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-1.5">
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-1.5 rounded-full w-[92%]" />
            </div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Просмотров</span>
            <span className="text-white font-medium flex items-center gap-1">
              <Eye className="w-3.5 h-3.5 text-gray-500" />
              1,284
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Откликов на проекты</span>
            <span className="text-white font-medium">56</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const ProjectsTab = ({ projectsCount }: { projectsCount: number }) => (
  
  <div className="text-center py-16">
    <div className="inline-flex p-4 bg-blue-500/10 rounded-2xl mb-4 border border-blue-500/10">
      <Briefcase className="w-12 h-12 text-blue-400" />
    </div>
    <h3 className="text-white font-semibold text-lg mb-2">
      Всего проектов: {projectsCount}
    </h3>
    <p className="text-gray-500 text-sm max-w-md mx-auto">
      Здесь будут отображаться все проекты, размещённые компанией
    </p>
    <PrimaryButton variant="primary" className="mt-4 gap-2">
      <Briefcase className="w-4 h-4" />
      Создать проект
    </PrimaryButton>
  </div>
);

export const ReviewsTab = ({
  reviewsCount,
  rating,
}: {
  reviewsCount: number;
  rating: number;
}) => (
  <div className="text-center py-16">
    <div className="inline-flex p-4 bg-yellow-500/10 rounded-2xl mb-4 border border-yellow-500/10">
      <Star className="w-12 h-12 text-yellow-400 fill-yellow-400" />
    </div>
    <h3 className="text-white font-semibold text-lg mb-2">
      Рейтинг {rating} ⭐ ({reviewsCount} отзывов)
    </h3>
    <p className="text-gray-500 text-sm max-w-md mx-auto">
      Отзывы сотрудников и партнёров о компании
    </p>
    <div className="flex justify-center gap-1 mt-4">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-6 h-6 ${star <= Math.round(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-600"}`}
        />
      ))}
    </div>
  </div>
);

 export const SettingsTab = () => {
  const settingsItems = [
    {
      icon: Shield,
      label: "Безопасность",
      description: "Настройки доступа и авторизация",
    },
    {
      icon: CreditCard,
      label: "Платежи",
      description: "Тарифы и способы оплаты",
    },
    {
      icon: FileText,
      label: "Документы",
      description: "Юридические и финансовые документы",
    },
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-white font-semibold text-lg flex items-center gap-2">
        <Settings className="w-5 h-5 text-gray-400" />
        Настройки профиля
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {settingsItems.map((item) => (
          <button
            key={item.label}
            className="flex items-center gap-4 p-4 bg-gray-800/30 rounded-xl hover:bg-gray-800/50 transition-all duration-200 group border border-gray-800/50 hover:border-gray-700"
          >
            <div className="p-2 bg-gray-700/30 rounded-lg group-hover:bg-gray-700/50 transition-colors">
              <item.icon className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-gray-300 text-sm font-medium group-hover:text-white transition-colors">
                {item.label}
              </p>
              <p className="text-xs text-gray-500">{item.description}</p>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-gray-300 transition-colors" />
          </button>
        ))}
      </div>

      <div className="mt-6 p-4 bg-red-500/10 rounded-2xl border border-red-500/20">
        <button className="flex items-center gap-3 text-red-400 hover:text-red-300 transition-colors w-full">
          <div className="p-2 bg-red-500/20 rounded-lg">
            <LogOut className="w-4 h-4" />
          </div>
          <span className="font-medium">Удалить аккаунт</span>
          <span className="text-xs text-red-500/70 ml-auto">
            Необратимое действие
          </span>
        </button>
      </div>
    </div>
  );
};
