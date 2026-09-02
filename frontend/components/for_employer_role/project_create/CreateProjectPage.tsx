// app/employer/projects/create/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  FileText, 
  Users, 
  Clock, 
  DollarSign,
  Settings,
  Plus,
  X,
  Trash2,
  HelpCircle,
  Upload,
  Globe,
  Code,
  Palette,
  TrendingUp,
  Shield,
  Zap,
  Briefcase,
  Star,
  AlertCircle,
  SmartphoneIcon,
  Building2Icon
} from 'lucide-react';
import { PrimaryButton } from '@/components/ui/PrimaryButton';

// ============================================
// ТИПЫ
// ============================================

interface ProjectFormData {
  // Шаг 1: Основная информация
  title: string;
  category: string;
  subcategory: string;
  description: string;
  attachments: File[];
  
  // Шаг 2: Технические требования
  technologies: string[];
  experience: string;
  skills: string[];
  
  // Шаг 3: Условия работы
  workType: 'remote' | 'office' | 'hybrid';
  location?: string;
  duration: string;
  startDate: string;
  
  // Шаг 4: Бюджет
  budgetType: 'fixed' | 'hourly' | 'milestone';
  budget: number;
  currency: string;
  milestones: Milestone[];
  
  // Шаг 5: Дополнительно
  requirements: string[];
  benefits: string[];
  isUrgent: boolean;
  isFeatured: boolean;
  isConfidential: boolean;
}

interface Milestone {
  id: string;
  title: string;
  description: string;
  percentage: number;
  deadline: string;
}

interface Step {
  id: number;
  title: string;
  icon: React.ReactNode;
  description: string;
}

// ============================================
// КОНСТАНТЫ
// ============================================

const STEPS: Step[] = [
  { id: 1, title: 'Основное', icon: <FileText className="w-5 h-5" />, description: 'Название и описание проекта' },
  { id: 2, title: 'Технологии', icon: <Code className="w-5 h-5" />, description: 'Стек и требования' },
  { id: 3, title: 'Условия', icon: <Clock className="w-5 h-5" />, description: 'Сроки и формат работы' },
  { id: 4, title: 'Бюджет', icon: <DollarSign className="w-5 h-5" />, description: 'Оплата и этапы' },
  { id: 5, title: 'Публикация', icon: <Settings className="w-5 h-5" />, description: 'Финиш и настройки' },
];

const CATEGORIES = [
  { id: 'web-dev', label: 'Веб-разработка', icon: Globe },
  { id: 'mobile-dev', label: 'Мобильная разработка', icon: SmartphoneIcon},
  { id: 'design', label: 'Дизайн и графика', icon: Palette },
  { id: 'marketing', label: 'Маркетинг и SEO', icon: TrendingUp },
  { id: 'devops', label: 'DevOps и администрирование', icon: Shield },
  { id: 'ai', label: 'Искусственный интеллект', icon: Zap },
  { id: 'other', label: 'Другое', icon: Briefcase },
];

const EXPERIENCE_LEVELS = [
  'Junior (0-2 года)',
  'Middle (2-5 лет)',
  'Senior (5-8 лет)',
  'Lead (8+ лет)',
  'Любой уровень',
];

const TECHNOLOGIES = [
  'JavaScript', 'TypeScript', 'React', 'Next.js', 'Vue.js', 'Angular',
  'Node.js', 'Python', 'Java', 'C#', 'PHP', 'Go', 'Rust',
  'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'Kubernetes', 'AWS',
  'Figma', 'Adobe XD', 'Photoshop', 'Illustrator', 'Blender',
  'Swift', 'Kotlin', 'Flutter', 'React Native', 'Unity',
];

const WORK_TYPES = [
  { id: 'remote', label: 'Удаленно', icon: Globe },
  { id: 'office', label: 'В офисе', icon: Building2Icon },
  { id: 'hybrid', label: 'Гибрид', icon: Users },
];

const DURATION_OPTIONS = [
  'До 1 недели',
  '1-2 недели',
  '1 месяц',
  '2-3 месяца',
  '3-6 месяцев',
  '6+ месяцев',
  'Долгосрочный проект',
];

const BUDGET_TYPES = [
  { id: 'fixed', label: 'Фиксированная цена', icon: DollarSign },
  { id: 'hourly', label: 'Почасовая оплата', icon: Clock },
  { id: 'milestone', label: 'Поэтапная оплата', icon: Check },
];

const CURRENCIES = ['₽', '$', '€', '£'];

// ============================================
// ОСНОВНОЙ КОМПОНЕНТ
// ============================================

export default function CreateProjectPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<ProjectFormData>({
    title: '',
    category: '',
    subcategory: '',
    description: '',
    attachments: [],
    technologies: [],
    experience: '',
    skills: [],
    workType: 'remote',
    location: '',
    duration: '',
    startDate: '',
    budgetType: 'fixed',
    budget: 0,
    currency: '₽',
    milestones: [],
    requirements: [],
    benefits: [],
    isUrgent: false,
    isFeatured: false,
    isConfidential: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < STEPS.length) {
        setCurrentStep(currentStep + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        handleSubmit();
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    switch (step) {
      case 1:
        if (!formData.title.trim()) newErrors.title = 'Название проекта обязательно';
        if (!formData.category) newErrors.category = 'Выберите категорию';
        if (formData.description.length < 50) newErrors.description = 'Описание должно быть не менее 50 символов';
        break;
      case 2:
        if (formData.technologies.length === 0) newErrors.technologies = 'Выберите хотя бы одну технологию';
        if (!formData.experience) newErrors.experience = 'Выберите уровень опыта';
        break;
      case 3:
        if (!formData.duration) newErrors.duration = 'Выберите длительность проекта';
        if (!formData.startDate) newErrors.startDate = 'Укажите дату начала';
        break;
      case 4:
        if (formData.budget <= 0) newErrors.budget = 'Укажите бюджет';
        if (formData.budgetType === 'milestone' && formData.milestones.length === 0) {
          newErrors.milestones = 'Добавьте хотя бы один этап';
        }
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      // API call to create project
      await new Promise(resolve => setTimeout(resolve, 2000));
      setShowSuccess(true);
      setTimeout(() => {
        router.push('/employer/projects');
      }, 3000);
    } catch (error) {
      console.error('Error creating project:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateFormData = (key: keyof ProjectFormData, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors(prev => ({ ...prev, [key]: '' }));
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Заголовок */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => router.back()}
            className="p-2 hover:bg-gray-800 rounded-xl transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-400" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white">Создание проекта</h1>
            <p className="text-gray-400 text-sm">Заполните все шаги для публикации проекта</p>
          </div>
        </div>

        {/* Прогресс-бар */}
        <div className="mb-10">
          <div className="flex justify-between mb-3">
            {STEPS.map((step) => (
              <div
                key={step.id}
                className="flex flex-col items-center flex-1"
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                    currentStep >= step.id
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                      : 'bg-gray-800 text-gray-500'
                  }`}
                >
                  {currentStep > step.id ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    step.icon
                  )}
                </div>
                <span className={`text-xs mt-2 hidden sm:block ${
                  currentStep >= step.id ? 'text-white' : 'text-gray-500'
                }`}>
                  {step.title}
                </span>
              </div>
            ))}
          </div>
          <div className="relative h-1 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500"
              style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
            />
          </div>
        </div>

        {/* Форма */}
        <div className="bg-gray-900/90 backdrop-blur-sm rounded-2xl border border-gray-800 p-6 md:p-8">
          {!showSuccess ? (
            <>
              {/* Шаг 1: Основная информация */}
              {currentStep === 1 && (
                <Step1 
                  formData={formData} 
                  updateFormData={updateFormData} 
                  errors={errors} 
                />
              )}

              {/* Шаг 2: Технологии */}
              {currentStep === 2 && (
                <Step2 
                  formData={formData} 
                  updateFormData={updateFormData} 
                  errors={errors} 
                />
              )}

              {/* Шаг 3: Условия работы */}
              {currentStep === 3 && (
                <Step3 
                  formData={formData} 
                  updateFormData={updateFormData} 
                  errors={errors} 
                />
              )}

              {/* Шаг 4: Бюджет */}
              {currentStep === 4 && (
                <Step4 
                  formData={formData} 
                  updateFormData={updateFormData} 
                  errors={errors} 
                />
              )}

              {/* Шаг 5: Публикация */}
              {currentStep === 5 && (
                <Step5 
                  formData={formData} 
                  updateFormData={updateFormData} 
                />
              )}

              {/* Навигация */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-800">
                <PrimaryButton
                  variant="gray_800"
                  onClick={handleBack}
                  disabled={currentStep === 1}
                  className="gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Назад
                </PrimaryButton>

                <div className="flex items-center gap-3">
                  <span className="text-sm text-gray-500">
                    Шаг {currentStep} из {STEPS.length}
                  </span>
                  <PrimaryButton
                    variant="primary"
                    onClick={handleNext}
                    disabled={isSubmitting}
                    className="gap-2 min-w-[120px]"
                  >
                    {currentStep === STEPS.length ? (
                      isSubmitting ? (
                        <>Создание...</>
                      ) : (
                        <>Опубликовать <Check className="w-4 h-4" /></>
                      )
                    ) : (
                      <>Далее <ArrowRight className="w-4 h-4" /></>
                    )}
                  </PrimaryButton>
                </div>
              </div>
            </>
          ) : (
            <SuccessScreen />
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================
// ШАГ 1: ОСНОВНАЯ ИНФОРМАЦИЯ
// ============================================

const Step1 = ({ formData, updateFormData, errors }: any) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    updateFormData('attachments', [...formData.attachments, ...files]);
  };

  const removeFile = (index: number) => {
    const newFiles = formData.attachments.filter((_: any, i: number) => i !== index);
    updateFormData('attachments', newFiles);
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-white mb-2">
          Основная информация о проекте
        </h3>
        <p className="text-sm text-gray-400">
          Четкое описание поможет найти лучших специалистов
        </p>
      </div>

      <div className="space-y-4">
        {/* Название */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Название проекта <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => updateFormData('title', e.target.value)}
            placeholder="Например: Разработка интернет-магазина на React"
            className={`w-full px-4 py-3 bg-gray-800 border ${
              errors.title ? 'border-red-500' : 'border-gray-700'
            } rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors`}
          />
          {errors.title && (
            <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {errors.title}
            </p>
          )}
        </div>

        {/* Категория */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Категория <span className="text-red-400">*</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => updateFormData('category', cat.id)}
                  className={`p-3 rounded-xl border transition-all duration-200 flex items-center gap-2 ${
                    formData.category === cat.id
                      ? 'border-blue-500 bg-blue-500/10 text-blue-400'
                      : 'border-gray-700 bg-gray-800/50 text-gray-400 hover:border-gray-600 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{cat.label}</span>
                </button>
              );
            })}
          </div>
          {errors.category && (
            <p className="text-red-400 text-sm mt-1">{errors.category}</p>
          )}
        </div>

        {/* Описание */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Описание проекта <span className="text-red-400">*</span>
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => updateFormData('description', e.target.value)}
            placeholder="Опишите подробно, что нужно сделать, какие технологии использовать, ожидаемый результат..."
            rows={6}
            className={`w-full px-4 py-3 bg-gray-800 border ${
              errors.description ? 'border-red-500' : 'border-gray-700'
            } rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors resize-none`}
          />
          <div className="flex justify-between mt-1">
            <p className="text-sm text-gray-500">
              {formData.description.length} символов (минимум 50)
            </p>
            {errors.description && (
              <p className="text-red-400 text-sm">{errors.description}</p>
            )}
          </div>
        </div>

        {/* Вложения */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Вложения (необязательно)
          </label>
          <div
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleFileDrop}
            className={`border-2 border-dashed rounded-xl p-6 text-center transition-colors ${
              isDragging
                ? 'border-blue-500 bg-blue-500/10'
                : 'border-gray-700 bg-gray-800/30'
            }`}
          >
            <Upload className="w-8 h-8 text-gray-500 mx-auto mb-2" />
            <p className="text-sm text-gray-400">
              Перетащите файлы сюда или <span className="text-blue-400 cursor-pointer hover:underline">выберите на компьютере</span>
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Поддерживаются: PDF, DOCX, JPG, PNG (макс. 10MB)
            </p>
          </div>
          {formData.attachments.length > 0 && (
            <div className="mt-3 space-y-2">
              {formData.attachments.map((file: File, index: number) => (
                <div key={index} className="flex items-center justify-between p-2 bg-gray-800 rounded-lg">
                  <span className="text-sm text-gray-300">{file.name}</span>
                  <button
                    onClick={() => removeFile(index)}
                    className="p-1 hover:bg-gray-700 rounded-lg transition-colors"
                  >
                    <X className="w-4 h-4 text-gray-400" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================
// ШАГ 2: ТЕХНОЛОГИИ
// ============================================

const Step2 = ({ formData, updateFormData, errors }: any) => {
  const [techInput, setTechInput] = useState('');
  const [skillInput, setSkillInput] = useState('');

  const addTechnology = (tech: string) => {
    if (tech.trim() && !formData.technologies.includes(tech.trim())) {
      updateFormData('technologies', [...formData.technologies, tech.trim()]);
    }
    setTechInput('');
  };

  const removeTechnology = (tech: string) => {
    updateFormData('technologies', formData.technologies.filter((t: string) => t !== tech));
  };

  const addSkill = (skill: string) => {
    if (skill.trim() && !formData.skills.includes(skill.trim())) {
      updateFormData('skills', [...formData.skills, skill.trim()]);
    }
    setSkillInput('');
  };

  const removeSkill = (skill: string) => {
    updateFormData('skills', formData.skills.filter((s: string) => s !== skill));
  };

  const filteredTechs = TECHNOLOGIES.filter(t =>
    t.toLowerCase().includes(techInput.toLowerCase()) &&
    !formData.technologies.includes(t)
  );

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-white mb-2">
          Технологии и требования
        </h3>
        <p className="text-sm text-gray-400">
          Укажите необходимые технологии и навыки для проекта
        </p>
      </div>

      <div className="space-y-4">
        {/* Технологии */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Технологии <span className="text-red-400">*</span>
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addTechnology(techInput)}
              placeholder="Введите технологию..."
              className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
            <PrimaryButton
              variant="gray_800"
              onClick={() => addTechnology(techInput)}
              className="px-4"
            >
              <Plus className="w-5 h-5" />
            </PrimaryButton>
          </div>
          {errors.technologies && (
            <p className="text-red-400 text-sm mt-1">{errors.technologies}</p>
          )}
          <div className="flex flex-wrap gap-2 mt-3">
            {formData.technologies.map((tech: string) => (
              <span
                key={tech}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-500/20 text-blue-400 rounded-lg text-sm"
              >
                {tech}
                <button onClick={() => removeTechnology(tech)} className="hover:text-white">
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>
          {techInput && filteredTechs.length > 0 && (
            <div className="mt-2 p-2 bg-gray-800 rounded-lg border border-gray-700 max-h-32 overflow-y-auto">
              {filteredTechs.slice(0, 6).map((tech) => (
                <button
                  key={tech}
                  onClick={() => addTechnology(tech)}
                  className="w-full text-left px-3 py-1.5 text-sm text-gray-300 hover:bg-gray-700 rounded-lg transition-colors"
                >
                  {tech}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Опыт */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Уровень опыта <span className="text-red-400">*</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {EXPERIENCE_LEVELS.map((level) => (
              <button
                key={level}
                onClick={() => updateFormData('experience', level)}
                className={`p-3 rounded-xl border transition-all duration-200 text-sm ${
                  formData.experience === level
                    ? 'border-blue-500 bg-blue-500/10 text-blue-400'
                    : 'border-gray-700 bg-gray-800/50 text-gray-400 hover:border-gray-600 hover:text-white'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
          {errors.experience && (
            <p className="text-red-400 text-sm mt-1">{errors.experience}</p>
          )}
        </div>

        {/* Навыки */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Ключевые навыки (необязательно)
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addSkill(skillInput)}
              placeholder="Например: Redux, GraphQL, Docker..."
              className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
            <PrimaryButton
              variant="gray_800"
              onClick={() => addSkill(skillInput)}
              className="px-4"
            >
              <Plus className="w-5 h-5" />
            </PrimaryButton>
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            {formData.skills.map((skill: string) => (
              <span
                key={skill}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-500/20 text-purple-400 rounded-lg text-sm"
              >
                {skill}
                <button onClick={() => removeSkill(skill)} className="hover:text-white">
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================
// ШАГ 3: УСЛОВИЯ РАБОТЫ
// ============================================

const Step3 = ({ formData, updateFormData, errors }: any) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-white mb-2">
          Условия работы
        </h3>
        <p className="text-sm text-gray-400">
          Определите формат, сроки и место работы
        </p>
      </div>

      <div className="space-y-4">
        {/* Тип работы */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Формат работы <span className="text-red-400">*</span>
          </label>
          <div className="grid grid-cols-3 gap-3">
            {WORK_TYPES.map((type) => {
              const Icon = type.icon;
              return (
                <button
                  key={type.id}
                  onClick={() => updateFormData('workType', type.id)}
                  className={`p-4 rounded-xl border transition-all duration-200 text-center ${
                    formData.workType === type.id
                      ? 'border-blue-500 bg-blue-500/10 text-blue-400'
                      : 'border-gray-700 bg-gray-800/50 text-gray-400 hover:border-gray-600 hover:text-white'
                  }`}
                >
                  <Icon className="w-6 h-6 mx-auto mb-1.5" />
                  <span className="text-sm font-medium">{type.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Локация (для офиса/гибрида) */}
        {(formData.workType === 'office' || formData.workType === 'hybrid') && (
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Адрес офиса
            </label>
            <input
              type="text"
              value={formData.location || ''}
              onChange={(e) => updateFormData('location', e.target.value)}
              placeholder="Москва, ул. Тверская, д. 1"
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        )}

        {/* Длительность */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Длительность проекта <span className="text-red-400">*</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {DURATION_OPTIONS.map((duration) => (
              <button
                key={duration}
                onClick={() => updateFormData('duration', duration)}
                className={`p-2.5 rounded-xl border transition-all duration-200 text-sm ${
                  formData.duration === duration
                    ? 'border-blue-500 bg-blue-500/10 text-blue-400'
                    : 'border-gray-700 bg-gray-800/50 text-gray-400 hover:border-gray-600 hover:text-white'
                }`}
              >
                {duration}
              </button>
            ))}
          </div>
          {errors.duration && (
            <p className="text-red-400 text-sm mt-1">{errors.duration}</p>
          )}
        </div>

        {/* Дата начала */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Планируемая дата начала <span className="text-red-400">*</span>
          </label>
          <input
            type="date"
            value={formData.startDate}
            onChange={(e) => updateFormData('startDate', e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-blue-500 transition-colors"
          />
          {errors.startDate && (
            <p className="text-red-400 text-sm mt-1">{errors.startDate}</p>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================
// ШАГ 4: БЮДЖЕТ
// ============================================

const Step4 = ({ formData, updateFormData, errors }: any) => {
  const [newMilestone, setNewMilestone] = useState<Partial<Milestone>>({});

  const addMilestone = () => {
    if (newMilestone.title && newMilestone.percentage) {
      const totalPercentage = formData.milestones.reduce(
        (sum: number, m: Milestone) => sum + m.percentage,
        0
      );
      if (totalPercentage + newMilestone.percentage <= 100) {
        updateFormData('milestones', [
          ...formData.milestones,
          { ...newMilestone, id: Date.now().toString() }
        ]);
        setNewMilestone({});
      }
    }
  };

  const removeMilestone = (id: string) => {
    updateFormData('milestones', formData.milestones.filter((m: Milestone) => m.id !== id));
  };

  const totalPercentage = formData.milestones.reduce(
    (sum: number, m: Milestone) => sum + m.percentage,
    0
  );

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-white mb-2">
          Бюджет проекта
        </h3>
        <p className="text-sm text-gray-400">
          Определите бюджет и способ оплаты
        </p>
      </div>

      <div className="space-y-4">
        {/* Тип бюджета */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Тип оплаты <span className="text-red-400">*</span>
          </label>
          <div className="grid grid-cols-3 gap-3">
            {BUDGET_TYPES.map((type) => {
              const Icon = type.icon;
              return (
                <button
                  key={type.id}
                  onClick={() => updateFormData('budgetType', type.id)}
                  className={`p-4 rounded-xl border transition-all duration-200 text-center ${
                    formData.budgetType === type.id
                      ? 'border-blue-500 bg-blue-500/10 text-blue-400'
                      : 'border-gray-700 bg-gray-800/50 text-gray-400 hover:border-gray-600 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5 mx-auto mb-1.5" />
                  <span className="text-sm font-medium">{type.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Сумма */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            {formData.budgetType === 'hourly' ? 'Ставка в час' : 'Общий бюджет'} <span className="text-red-400">*</span>
          </label>
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                {formData.currency}
              </span>
              <input
                type="number"
                value={formData.budget || ''}
                onChange={(e) => updateFormData('budget', Number(e.target.value))}
                placeholder="0"
                className="w-full pl-8 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
            <select
              value={formData.currency}
              onChange={(e) => updateFormData('currency', e.target.value)}
              className="px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-blue-500 transition-colors"
            >
              {CURRENCIES.map((curr) => (
                <option key={curr} value={curr}>{curr}</option>
              ))}
            </select>
          </div>
          {errors.budget && (
            <p className="text-red-400 text-sm mt-1">{errors.budget}</p>
          )}
        </div>

        {/* Milestones */}
        {formData.budgetType === 'milestone' && (
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Этапы оплаты
            </label>
            <div className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                <input
                  type="text"
                  placeholder="Название этапа"
                  value={newMilestone.title || ''}
                  onChange={(e) => setNewMilestone({ ...newMilestone, title: e.target.value })}
                  className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
                <input
                  type="text"
                  placeholder="Описание"
                  value={newMilestone.description || ''}
                  onChange={(e) => setNewMilestone({ ...newMilestone, description: e.target.value })}
                  className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="%"
                    value={newMilestone.percentage || ''}
                    onChange={(e) => setNewMilestone({ ...newMilestone, percentage: Number(e.target.value) })}
                    className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                  <PrimaryButton onClick={addMilestone} className="px-4">
                    <Plus className="w-5 h-5" />
                  </PrimaryButton>
                </div>
              </div>
              
              <div className="bg-gray-800/30 rounded-xl p-3">
                <div className="flex justify-between text-sm text-gray-400 mb-1">
                  <span>Распределение: {totalPercentage}%</span>
                  <span className={totalPercentage > 100 ? 'text-red-400' : ''}>
                    {totalPercentage > 100 ? 'Превышение!' : 'Осталось ' + (100 - totalPercentage) + '%'}
                  </span>
                </div>
                <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all ${
                      totalPercentage <= 100 ? 'bg-blue-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${Math.min(totalPercentage, 100)}%` }}
                  />
                </div>
              </div>

              {formData.milestones.length > 0 && (
                <div className="space-y-2">
                  {formData.milestones.map((milestone: Milestone) => (
                    <div
                      key={milestone.id}
                      className="flex items-center justify-between p-3 bg-gray-800 rounded-xl border border-gray-700"
                    >
                      <div>
                        <p className="text-white font-medium">{milestone.title}</p>
                        <p className="text-sm text-gray-400">{milestone.description}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-blue-400 font-medium">{milestone.percentage}%</span>
                        <button
                          onClick={() => removeMilestone(milestone.id)}
                          className="p-1.5 hover:bg-gray-700 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {errors.milestones && (
              <p className="text-red-400 text-sm mt-1">{errors.milestones}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================
// ШАГ 5: ПУБЛИКАЦИЯ
// ============================================

const Step5 = ({ formData, updateFormData }: any) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-white mb-2">
          Почти готово!
        </h3>
        <p className="text-sm text-gray-400">
          Проверьте данные и настройте дополнительные опции
        </p>
      </div>

      <div className="space-y-4">
        {/* Дополнительные опции */}
        <div className="bg-gray-800/30 rounded-xl p-4 space-y-3">
          <label className="flex items-center justify-between p-3 bg-gray-800 rounded-xl hover:bg-gray-700/50 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <Zap className="w-5 h-5 text-yellow-400" />
              <div>
                <p className="text-white font-medium">Срочный проект</p>
                <p className="text-sm text-gray-400">Приоритетное размещение на 7 дней</p>
              </div>
            </div>
            <div className="relative w-11 h-6 bg-gray-700 rounded-full transition-colors cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isUrgent}
                onChange={(e) => updateFormData('isUrgent', e.target.checked)}
                className="sr-only peer"
              />
              <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-all ${
                formData.isUrgent ? 'translate-x-5 bg-blue-500' : ''
              }`} />
            </div>
          </label>

          <label className="flex items-center justify-between p-3 bg-gray-800 rounded-xl hover:bg-gray-700/50 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <Star className="w-5 h-5 text-purple-400" />
              <div>
                <p className="text-white font-medium">Выделенный проект</p>
                <p className="text-sm text-gray-400">Продвижение в топе поиска</p>
              </div>
            </div>
            <div className="relative w-11 h-6 bg-gray-700 rounded-full transition-colors cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isFeatured}
                onChange={(e) => updateFormData('isFeatured', e.target.checked)}
                className="sr-only peer"
              />
              <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-all ${
                formData.isFeatured ? 'translate-x-5 bg-purple-500' : ''
              }`} />
            </div>
          </label>

          <label className="flex items-center justify-between p-3 bg-gray-800 rounded-xl hover:bg-gray-700/50 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-blue-400" />
              <div>
                <p className="text-white font-medium">Конфиденциальный проект</p>
                <p className="text-sm text-gray-400">Скрыть название компании</p>
              </div>
            </div>
            <div className="relative w-11 h-6 bg-gray-700 rounded-full transition-colors cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isConfidential}
                onChange={(e) => updateFormData('isConfidential', e.target.checked)}
                className="sr-only peer"
              />
              <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-all ${
                formData.isConfidential ? 'translate-x-5 bg-blue-500' : ''
              }`} />
            </div>
          </label>
        </div>
              
        {/* Превью */}
        <div className="bg-gray-800/30 rounded-xl p-4 border border-gray-700">
          <h4 className="text-sm font-medium text-gray-400 mb-3">Превью проекта</h4>
          <div className="space-y-2 text-sm">
            <p className="text-white font-medium">{formData.title || 'Название проекта'}</p>
            <p className="text-gray-400 line-clamp-2">{formData.description || 'Описание проекта'}</p>
            <div className="flex flex-wrap gap-2">
              {formData.technologies.slice(0, 5).map((tech: string) => (
                <span key={tech} className="px-2 py-0.5 bg-gray-700 rounded-full text-xs text-gray-300">
                  {tech}
                </span>
              ))}
              {formData.technologies.length > 5 && (
                <span className="text-xs text-gray-500">+{formData.technologies.length - 5}</span>
              )}
            </div>
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span>{formData.duration || 'Срок не указан'}</span>
              <span>{formData.budget || '0'} {formData.currency}</span>
              <span>{formData.budgetType === 'fixed' ? 'Фиксированная' : formData.budgetType === 'hourly' ? 'Почасовая' : 'Поэтапная'}</span>
            </div>
          </div>
        </div>

        {/* Подтверждение */}
        <div className="flex items-start gap-3 p-4 bg-blue-500/10 rounded-xl border border-blue-500/20">
          <Check className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm text-gray-300">
              Нажимая "Опубликовать", вы соглашаетесь с правилами платформы и подтверждаете, что все данные корректны.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================
// SUCCESS SCREEN
// ============================================

const SuccessScreen = () => (
  <div className="text-center py-12">
    <div className="w-20 h-20 mx-auto mb-4 bg-emerald-500/20 rounded-full flex items-center justify-center animate-bounce">
      <Check className="w-10 h-10 text-emerald-400" />
    </div>
    <h3 className="text-2xl font-bold text-white mb-2">Проект создан!</h3>
    <p className="text-gray-400 mb-4">Ваш проект успешно опубликован и ждет откликов</p>
    <div className="flex items-center justify-center gap-4 text-sm">
      <span className="text-gray-500">⏳ 3 секунды...</span>
    </div>
  </div>
);

