import React from 'react';

const Description = () => {
    return (
       <div className="flex justify-center    flex-col max-lg:hidden gap-5  ">
        {/* Логотип/бренд с градиентом — темно-голубые цвета */}
        <div className="flex  gap-6  flex-col text-5xl">
          <h1>Добро пожаловать в</h1>
          <h1 className='text-blue-500'>Codeloy.com</h1>
        </div>
        {/* Тэглайн */}
        <div className="space-y-2 mt-2">
          <p className="text-lg text-[#6b7280] leading-relaxed">
            Не просто код.
          </p>
          <p className="text-2xl font-semibold text-[#f3f4f6] leading-tight">
            Команда. Опыт. <span className="text-[#3b82f6]">Карьера.</span>
          </p>
        </div>

        {/* Декоративная линия */}
        <div className="w-16 h-1 bg-gradient-to-r from-[#1e3a5f] to-[#3b82f6] rounded-full mt-4" />

        {/* Дополнительный вдохновляющий текст */}
        <p className="text-lg text-[#9ca3af] max-w-xs mt-4 leading-relaxed">
          Присоединяйся к сообществу, где джуны получают опыт, тимлиды — навыки
          управления, а менторы делятся мудростью.
        </p>
      </div>
    );
}

export default Description;
