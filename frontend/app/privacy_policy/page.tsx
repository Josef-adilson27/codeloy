// app/privacy-policy/page.tsx
import Link from "next/link";
import { FiArrowLeft, FiShield, FiLock, FiEye, FiTrash2 } from "react-icons/fi";

export const metadata = {
  title: "Политика конфиденциальности | TeamUp Dev",
  description:
    "Как мы собираем, используем и защищаем ваши данные на платформе TeamUp Dev",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen  py-12 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Кнопка назад */}
        <Link
          href="/profile"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition mb-8"
        >
          <FiArrowLeft className="w-4 h-4" />
          На главную
        </Link>

        {/* Заголовок */}
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 rounded-xl bg-blue-500/10">
            <FiShield className="w-8 h-8 text-blue-400" />
          </div>
          <div>
            <h1 className="text-xl md:text-4xl font-bold text-white">
              Политика конфиденциальности
            </h1>
            <p className="text-gray-400 text-sm mt-1">
              Последнее обновление:{" "}
              {new Date().toLocaleDateString("ru-RU", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>
        </div>

        <div className="space-y-8 text-gray-300">
          {/* 1. Введение */}
          <Section title="1. Введение">
            <p>
              Добро пожаловать на платформу <strong>TeamUp Dev</strong> (далее —
              «Платформа»). Мы серьезно относимся к вашей конфиденциальности и
              защите персональных данных.
            </p>
            <p className="mt-3">
              Эта Политика конфиденциальности объясняет, какие данные мы
              собираем, как мы их используем и какие у вас есть права.
            </p>
          </Section>

          {/* 2. Какие данные мы собираем */}
          <Section title="2. Какие данные мы собираем" icon={FiEye}>
            <div className="space-y-3">
              <div>
                <h4 className="text-white font-medium">
                  2.1. Данные, которые вы предоставляете
                </h4>
                <p className="text-sm text-gray-400 mt-1">
                  При регистрации и использовании платформы вы предоставляете
                  нам:
                </p>
                <ul className="list-disc list-inside text-gray-400 text-sm mt-1 space-y-1">
                  <li>Имя и фамилию</li>
                  <li>Email-адрес</li>
                  <li>Аватар (если загружаете)</li>
                  <li>
                    Информацию о профиле (навыки, опыт, технологии, личные
                    фотографии)
                  </li>
                  <li>
                    Сообщения, комментарии (автоматически удаляются с базы
                    данных после окончания проекта)
                  </li>
                  <li>
                    Данные о проектах и задачах (автоматически удаляются с базы
                    данных после окончания проекта)
                  </li>
                </ul>
                <p className="text-xs text-gray-500 mt-1">
                  Эти данные хранятся только в нашей базе данных до тех пор,
                  пока вы не удалите аккаунт
                </p>
              </div>

              <div>
                <h4 className="text-white font-medium">
                  2.2. Данные, которые мы собираем автоматически
                </h4>
                <ul className="list-disc list-inside text-gray-400 text-sm mt-1 space-y-1">
                  <li>IP-адрес (в некоторых случаях)</li>
                  <li>Тип устройства и браузер (User-Agent)</li>
                  <li>Дата и время посещения (для пользователей)</li>
                  <li>Cookie-файлы  (авторизация, безопасность)</li>
                </ul>
                <p className="text-xs text-gray-500 mt-1">
                  Эти данные хранятся в системных логах до 30 дней и
                  используются для безопасности и аналитики.
                </p>
              </div>

              <div>
                <h4 className="text-white font-medium">
                  2.3. Данные из внешних сервисов (GitHub/GitLab)
                </h4>
                <ul className="list-disc list-inside text-gray-400 text-sm mt-1 space-y-1">
                  <li>Имя пользователя и аватар</li>
                  <li>Публичные репозитории (при интеграции)</li>
                  <li>Статистика коммитов и Pull Requests</li>
                </ul>
                <p className="text-xs text-gray-500 mt-1">
                  Эти данные мы получаем только с вашего согласия при
                  авторизации через GitHub/GitLab.
                </p>
              </div>
            </div>
          </Section>

          {/* 3. Как мы используем данные */}
          <Section title="3. Как мы используем данные" icon={FiLock}>
            <ul className="list-disc list-inside text-gray-400 text-sm space-y-1">
              <li>✅ Для предоставления доступа к платформе</li>
              <li>✅ Для управления проектами и командами</li>
              <li>✅ Для отправки уведомлений и сообщений</li>
              <li>✅ Для улучшения работы платформы</li>
              <li>✅ Для анализа и статистики</li>
              <li>
                ❌ Мы гарантированно НЕ передаем и НЕ продаем данные вашего
                профиля третьим лицам. Исключение если этого требует закон РФ.
              </li>
            </ul>
          </Section>

          {/* 4. Файлы cookie */}
          <Section title="4. Файлы cookie" icon={FiLock}>
            <p>Мы используем файлы cookie для улучшения работы платформы:</p>
            <div className="mt-3 space-y-3">
              <CookieCategory
                name="Необходимые"
                description="Обеспечивают работу платформы (авторизация, безопасность)"
                required
              />
              <CookieCategory
                name="Аналитические (пока не используем)"
                description="Помогают понять, как вы используете платформу"
              />
              <CookieCategory
                name="Маркетинговые (пока не используем)"
                description="Используются для персонализации рекламы"
              />
              <CookieCategory
                name="Функциональные (пока не используем)"
                description="Запоминают ваши настройки и предпочтения"
              />
            </div>
            <p className="text-sm text-gray-500 mt-4">
              Вы можете управлять настройками cookie в любое время через нашу
              панель управления.
            </p>
          </Section>

          {/* 5. С кем мы делимся данными */}
          <Section title="5. С кем мы делимся данными">
            <ul className="list-disc list-inside text-gray-400 text-sm space-y-1">
              <li>С вами — вы видите свои данные</li>
              <li>С командой проекта (тимлид, менторы, участники)</li>
              <li>С нашими техническими партнерами (хостинг, аналитика)</li>
              <li>По требованию закона (в установленных случаях)</li>
            </ul>
          </Section>

          {/* 6. Как мы защищаем данные */}
          <Section title="6. Как мы защищаем данные" >
            <ul className="list-disc list-inside text-gray-400 text-sm space-y-1">
              <li>🔒 Все данные передаются по HTTPS</li>
              <li>🔒 Пароли хранятся в захешированном виде</li>
              <li>🔒 Доступ к данным ограничен по ролям</li>
              {/* <li>🔒 Мы используем двухфакторную аутентификацию</li> */}
              <li>🔒 Регулярные проверки безопасности</li>
            </ul>
          </Section>

          {/* 7. Ваши права */}
          {/* <Section title="7. Ваши права" icon={FiTrash2}>
            <p>Вы имеете право:</p>
            <ul className="list-disc list-inside text-gray-400 text-sm mt-2 space-y-1">
              <li>✅ Узнать, какие данные мы храним о вас</li>
              <li>✅ Исправить неточные данные</li>
              <li>✅ Удалить свои данные (аккаунт)</li>
              <li>✅ Отозвать согласие на обработку данных</li>
              <li>✅ Экспортировать свои данные</li>
            </ul>
            <p className="mt-3 text-sm text-gray-500">
              Для реализации своих прав напишите нам на{" "}
              <span className="text-blue-400">privacy@teamup.dev</span>
            </p>
          </Section> */}

          {/* 7. Изменения */}
          <Section title="7. Изменения в политике">
            <p>
              Мы можем обновлять эту политику. О всех изменениях мы уведомим вас
              через платформу или по электронной почте.
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Последнее обновление:{" "}
              {new Date().toLocaleDateString("ru-RU", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </Section>

          {/* 8. Контакты */}
          <Section title="8. Контакты">
            <p className="text-gray-400">
              Если у вас есть вопросы о нашей политике конфиденциальности,
              свяжитесь с нами:
            </p>
            <div className="mt-3 space-y-1 text-sm">
              <p>
                📧{" "}
                <Link
                  href="mailto:privacy@teamup.dev"
                  className="text-blue-400 hover:underline"
                >
                  privacy@teamup.dev
                </Link>
              </p>
              <p>
                🌐{" "}
                <Link href="/" className="text-blue-400 hover:underline">
                  teamup.dev
                </Link>
              </p>
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
}

// ============================================
// ВСПОМОГАТЕЛЬНЫЕ КОМПОНЕНТЫ
// ============================================

const Section = ({
  title,
  children,
  icon: Icon,
}: {
  title: string;
  children: React.ReactNode;
  icon?: React.ElementType;
}) => {
  return (
    <section className="bg-gray-800/20 border border-gray-700/30 rounded-xl p-6">
      <div className="flex items-center gap-2 mb-4">
        {Icon && <Icon className="w-5 h-5 text-blue-400" />}
        <h2 className="text-xl font-semibold text-white">{title}</h2>
      </div>
      <div className="text-gray-300 text-sm leading-relaxed space-y-3">
        {children}
      </div>
    </section>
  );
};

const CookieCategory = ({
  name,
  description,
  required = false,
}: {
  name: string;
  description: string;
  required?: boolean;
}) => {
  return (
    <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg border border-gray-700/30">
      <div>
        <p className="text-sm text-white font-medium">{name}</p>
        <p className="text-xs text-gray-500">{description}</p>
      </div>
      {required ? (
        <span className="text-xs text-green-400 bg-green-500/10 px-2 py-0.5 rounded">
          Всегда включено
        </span>
      ) : (
        <span className="text-xs text-gray-500">Вы можете отключить</span>
      )}
    </div>
  );
};
