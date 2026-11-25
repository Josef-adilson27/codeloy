 function EmployersCta() {
  return (
    <section className="py-10 ">
      <div className="container mx-auto  text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Готовы найти <span className="text-sky-500">следующую звезду</span> вашей команды?
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
          Присоединяйтесь к компаниям, которые уже находят сотрудников через реальные проекты
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-6 py-3 bg-sky-500 text-white rounded-lg font-medium hover:bg-sky-600 transition">
            Зарегистрироваться как работодатель
          </button>
          <button className="px-6 py-3 border border-border rounded-lg font-medium text-foreground hover:bg-sky-500/10 transition">
            Записаться на демо
          </button>
        </div>
      </div>
    </section>
  );
}


export default EmployersCta;
