export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-800 bg-gray-950/95 backdrop-blur-md supports-backdrop-filter:bg-gray-950/60 ">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <span className="text-xl font-bold  text-sky-500 "> ITForge</span>
          <nav className="hidden md:flex gap-6">
            <a
              href="#faq"
              className="text-sm font-medium text-gray-400 hover:text-gray-100 transition-colors duration-200"
            >
              Работодателям
            </a>
            <a
              href="#features"
              className="text-sm font-medium text-gray-400 hover:text-gray-100 transition-colors duration-200"
            >
              Возможности
            </a>
            <a
              href="#roles"
              className="text-sm font-medium text-gray-400 hover:text-gray-100 transition-colors duration-200"
            >
              Роли
            </a>
            <a
              href="#faq"
              className="text-sm font-medium text-gray-400 hover:text-gray-100 transition-colors duration-200"
            >
              Вопросы
            </a>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 text-sm font-medium  text-gray-300 hover:text-white transition-colors duration-200 rounded-md">
            Войти
          </button>
          <button className="px-4 py-2 text-sm font-medium bg-sky-500 text-white rounded-lg  hover:bg-sky-500/50 transition-colors duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-950">
            Начать
          </button>
        </div>
      </div>
    </header>
  );
}
