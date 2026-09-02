// components/mentor/MentorHelpRequestCard.tsx
'use client';

import { useState } from 'react';
import { FaCalendar, FaCode, FaFileCode } from 'react-icons/fa6';
import { FiCheck, FiCheckCircle, FiChevronDown, FiChevronUp, FiClock, FiCopy, FiLink, FiMessageCircle, FiSend } from 'react-icons/fi';

// ============================================
// ТИПЫ
// ============================================
type HelpRequest = {
  id: string;
  title: string;
  description: string;
  category: 'architecture' | 'code_review' | 'technical_advice' | 'optimization' | 'security' | 'testing' | 'other';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'in_progress' | 'resolved' | 'closed';
  developer: {
    id: string;
    name: string;
    avatar: string;
    role: string;
    experience: string;
  };
  project: {
    id: string;
    name: string;
    techStack: string[];
  };
  codeSnippet?: string;
  files?: string[];
  createdAt: string;
  updatedAt: string;
  responses: {
    id: string;
    mentorId: string;
    mentorName: string;
    mentorAvatar: string;
    content: string;
    codeSnippet?: string;
    links?: string[];
    createdAt: string;
  }[];
};

// ============================================
// МОКОВЫЕ ДАННЫЕ
// ============================================
const MOCK_HELP_REQUEST: HelpRequest = {
  id: 'req_1',
  title: 'Проблема с производительностью запросов к БД',
  description: 'У нас есть запрос, который выполняется более 5 секунд на таблице с 1.5 млн записей. Я попробовал добавить индексы, но это не помогло. Нужен совет по оптимизации.',
  category: 'optimization',
  priority: 'high',
  status: 'pending',
  developer: {
    id: 'dev_1',
    name: 'Анна Иванова',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=anna',
    role: 'Frontend Developer',
    experience: '3 года',
  },
  project: {
    id: 'proj_1',
    name: 'TaskFlow — система управления проектами',
    techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
  },
  codeSnippet: `-- Проблемный запрос
SELECT 
  u.id, u.name, u.email,
  COUNT(t.id) as task_count,
  AVG(t.completed_at - t.created_at) as avg_completion_time
FROM users u
LEFT JOIN tasks t ON t.user_id = u.id AND t.status = 'completed'
WHERE u.created_at > '2024-01-01'
GROUP BY u.id
HAVING COUNT(t.id) > 5
ORDER BY avg_completion_time DESC
LIMIT 100;`,
  files: ['schema.sql', 'explain_analyze.txt'],
  createdAt: '2026-07-13T15:30:00Z',
  updatedAt: '2026-07-13T15:30:00Z',
  responses: [],
};

// ============================================
// КАРТОЧКА
// ============================================
interface MentorHelpRequestCardProps {
  request?: HelpRequest;
  onAccept?: (id: string) => void;
  onReject?: (id: string) => void;
  onResolve?: (id: string) => void;
  onSendResponse?: (id: string, content: string) => void;
  isMentor?: boolean;
}

export const MentorHelpRequestCard = ({
  request = MOCK_HELP_REQUEST,
  onAccept,
  onReject,
  onResolve,
  onSendResponse,
  isMentor = true,
}: MentorHelpRequestCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [responseText, setResponseText] = useState('');
  const [showResponseForm, setShowResponseForm] = useState(false);
  const [copied, setCopied] = useState(false);

  // ============================================
  // ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
  // ============================================
  const getCategoryIcon = (category: string) => {
    const icons = {
      architecture: '🏛️',
      code_review: '👀',
      technical_advice: '💡',
      optimization: '⚡',
      security: '🔒',
      testing: '🧪',
      other: '📌',
    };
    return icons[category as keyof typeof icons] || '📌';
  };

  const getCategoryLabel = (category: string) => {
    const labels = {
      architecture: 'Архитектура',
      code_review: 'Код-ревью',
      technical_advice: 'Техсовет',
      optimization: 'Оптимизация',
      security: 'Безопасность',
      testing: 'Тестирование',
      other: 'Другое',
    };
    return labels[category as keyof typeof labels] || category;
  };

  const getPriorityColor = (priority: string) => {
    const colors = {
      low: 'text-green-400 bg-green-500/10 border-green-500/20',
      medium: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
      high: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
      urgent: 'text-red-400 bg-red-500/10 border-red-500/20',
    };
    return colors[priority as keyof typeof colors] || colors.medium;
  };

  const getStatusColor = (status: string) => {
    const colors = {
      pending: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
      in_progress: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
      resolved: 'text-green-400 bg-green-500/10 border-green-500/20',
      closed: 'text-gray-400 bg-gray-500/10 border-gray-500/20',
    };
    return colors[status as keyof typeof colors] || colors.pending;
  };

  const getStatusLabel = (status: string) => {
    const labels = {
      pending: 'Ожидает',
      in_progress: 'В работе',
      resolved: 'Решено',
      closed: 'Закрыто',
    };
    return labels[status as keyof typeof labels] || status;
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString('ru-RU', {
      day: 'numeric',
      month: 'long',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // ============================================
  // ОБРАБОТЧИКИ
  // ============================================
  const handleSendResponse = () => {
    if (!responseText.trim()) return;
    onSendResponse?.(request.id, responseText);
    setResponseText('');
    setShowResponseForm(false);
  };

  // ============================================
  // РЕНДЕР
  // ============================================
  return (
    <div className="bg-gray-900/80 border border-gray-700/50 rounded-2xl overflow-hidden shadow-2xl shadow-black/20">
      {/* ============================================
      ЗАГОЛОВОК
      ============================================ */}
      <div className="p-5 border-b border-gray-700/50">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center flex-wrap gap-2">
              <h3 className="text-white font-semibold text-lg">{request.title}</h3>
            </div>

            <div className="flex flex-wrap items-center gap-3 mt-2">
              <span className="flex items-center gap-1 text-sm text-gray-400">
                <span className="text-lg">{getCategoryIcon(request.category)}</span>
                {getCategoryLabel(request.category)}
              </span>
              <span
                className={`px-2.5 py-0.5 text-xs rounded-full border ${getPriorityColor(
                  request.priority
                )}`}
              >
                {request.priority.toUpperCase()}
              </span>
              <span
                className={`px-2.5 py-0.5 text-xs rounded-full border ${getStatusColor(
                  request.status
                )}`}
              >
                {getStatusLabel(request.status)}
              </span>
            </div>
          </div>

          {/* Действия для ментора */}
          {isMentor && request.status === 'pending' && (
            <div className="flex flex-col sm:flex-row gap-2 flex-shrink-0">
              <button
                onClick={() => onAccept?.(request.id)}
                className="px-4 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-lg transition text-sm font-medium"
              >
                Принять
              </button>
              <button
                onClick={() => onReject?.(request.id)}
                className="px-4 py-1.5 bg-red-600/20 hover:bg-red-600/30 text-red-400 rounded-lg transition text-sm font-medium border border-red-500/20"
              >
                Отклонить
              </button>
            </div>
          )}

          {isMentor && request.status === 'in_progress' && (
            <button
              onClick={() => onResolve?.(request.id)}
              className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition text-sm font-medium"
            >
              <FiCheckCircle className="w-4 h-4 inline mr-1" />
              Отметить решенным
            </button>
          )}
        </div>

        {/* Разработчик */}
        <div className="flex items-center gap-3 mt-3 pt-3 border-t border-gray-700/30">
          <img
            src={request.developer.avatar}
            alt={request.developer.name}
            className="w-8 h-8 rounded-full object-cover border border-gray-600"
          />
          <div>
            <p className="text-white text-sm font-medium">{request.developer.name}</p>
            <p className="text-gray-400 text-xs">
              {request.developer.role} • {request.developer.experience}
            </p>
          </div>
          <div className="ml-auto text-xs text-gray-500 flex items-center gap-1">
            <FaCalendar className="w-3.5 h-3.5" />
            {formatDate(request.createdAt)}
          </div>
        </div>

        {/* Проект */}
        <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
          <span>Проект:</span>
          <span className="text-gray-300">{request.project.name}</span>
          <span className="text-gray-600">•</span>
          <div className="flex gap-1">
            {request.project.techStack.slice(0, 3).map((tech) => (
              <span key={tech} className="px-1.5 py-0.5 bg-gray-700/30 rounded text-gray-400">
                {tech}
              </span>
            ))}
            {request.project.techStack.length > 3 && (
              <span className="text-gray-500">+{request.project.techStack.length - 3}</span>
            )}
          </div>
        </div>
      </div>

      {/* ============================================
      ТЕЛО (раскрывается)
      ============================================ */}
      <div className="p-5">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition"
        >
          {isExpanded ? (
            <>
              <FiChevronUp className="w-4 h-4" />
              Скрыть детали
            </>
          ) : (
            <>
              <FiChevronDown className="w-4 h-4" />
              Показать полное описание
            </>
          )}
        </button>

        {isExpanded && (
          <div className="mt-4 space-y-4 animate-fadeIn">
            {/* Описание */}
            <div>
              <h4 className="text-sm font-medium text-gray-400 mb-2">Описание</h4>
              <p className="text-gray-300 text-sm leading-relaxed">{request.description}</p>
            </div>

            {/* Код (если есть) */}
            {request.codeSnippet && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-gray-400 flex items-center gap-2">
                    <FaCode className="w-4 h-4" />
                    Фрагмент кода
                  </h4>
                  <button
                    onClick={() => copyToClipboard(request.codeSnippet!)}
                    className="text-xs text-gray-500 hover:text-white transition flex items-center gap-1"
                  >
                    {copied ? (
                      <>
                        <FiCheck className="w-3.5 h-3.5" />
                        Скопировано
                      </>
                    ) : (
                      <>
                        <FiCopy className="w-3.5 h-3.5" />
                        Копировать
                      </>
                    )}
                  </button>
                </div>
                <pre className="bg-gray-950/80 border border-gray-700/30 rounded-xl p-4 text-xs font-mono text-gray-300 overflow-x-auto max-h-48 overflow-y-auto">
                  {request.codeSnippet}
                </pre>
              </div>
            )}

            {/* Файлы (если есть) */}
            {request.files && request.files.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-gray-400 mb-2 flex items-center gap-2">
                  <FaFileCode className="w-4 h-4" />
                  Прикрепленные файлы
                </h4>
                <div className="flex flex-wrap gap-2">
                  {request.files.map((file) => (
                    <span
                      key={file}
                      className="px-3 py-1 bg-gray-800/50 border border-gray-700 rounded-lg text-xs text-gray-300 flex items-center gap-1.5"
                    >
                      <FiLink className="w-3 h-3" />
                      {file}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Ответы */}
            {request.responses.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-gray-400 mb-2 flex items-center gap-2">
                  <FiMessageCircle className="w-4 h-4" />
                  Ответы ({request.responses.length})
                </h4>
                <div className="space-y-3">
                  {request.responses.map((response) => (
                    <div
                      key={response.id}
                      className="bg-gray-800/30 border border-gray-700/30 rounded-xl p-3"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={response.mentorAvatar}
                          alt={response.mentorName}
                          className="w-6 h-6 rounded-full object-cover"
                        />
                        <span className="text-white text-sm font-medium">
                          {response.mentorName}
                        </span>
                        <span className="text-xs text-gray-500">{formatDate(response.createdAt)}</span>
                      </div>
                      <p className="text-gray-300 text-sm mt-2">{response.content}</p>
                      {response.codeSnippet && (
                        <pre className="mt-2 bg-gray-950/80 border border-gray-700/30 rounded-lg p-3 text-xs font-mono text-gray-300 overflow-x-auto">
                          {response.codeSnippet}
                        </pre>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Форма ответа (для ментора) */}
            {isMentor && request.status !== 'resolved' && request.status !== 'closed' && (
              <div className="mt-4 pt-4 border-t border-gray-700/30">
                {showResponseForm ? (
                  <div className="space-y-3">
                    <textarea
                      value={responseText}
                      onChange={(e) => setResponseText(e.target.value)}
                      rows={4}
                      placeholder="Напишите ответ..."
                      className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={handleSendResponse}
                        disabled={!responseText.trim()}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition disabled:opacity-50 text-sm flex items-center gap-2"
                      >
                        <FiSend className="w-4 h-4" />
                        Отправить
                      </button>
                      <button
                        onClick={() => {
                          setShowResponseForm(false);
                          setResponseText('');
                        }}
                        className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-lg transition text-sm"
                      >
                        Отмена
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => setShowResponseForm(true)}
                    className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg transition text-sm flex items-center gap-2 border border-gray-700"
                  >
                    <FiMessageCircle className="w-4 h-4" />
                    Написать ответ
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ============================================
      ФУТЕР
      ============================================ */}
      <div className="px-5 py-3 border-t border-gray-700/50 bg-gray-800/20">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <FiClock className="w-3.5 h-3.5" />
              Обновлено: {formatDate(request.updatedAt)}
            </span>
            <span className="flex items-center gap-1">
              <FiMessageCircle className="w-3.5 h-3.5" />
              {request.responses.length} ответов
            </span>
          </div>
          {request.status === 'resolved' && (
            <span className="flex items-center gap-1 text-green-400">
              <FiCheckCircle className="w-3.5 h-3.5" />
              Решено
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================
// КОМПОНЕНТ ДЛЯ СПИСКА
// ============================================
export const MentorHelpRequestsList = ({ requests = [MOCK_HELP_REQUEST] }: { requests?: HelpRequest[] }) => {
  return (
    <div className="space-y-4">
      {requests.map((request) => (
        <MentorHelpRequestCard
          key={request.id}
          request={request}
          isMentor={true}
        />
      ))}
    </div>
  );
};