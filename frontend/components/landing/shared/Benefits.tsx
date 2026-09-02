

  type PropsType = {
    icon:React.ElementType ,
    title: string,
    description: string,
  }

export function Benefits({features}:{features:PropsType[]}) {
  return (
    <section id="features" className=" relative overflow-hidden">
      {/* Фоновый градиент */}
      <div className="absolute " />
      
      <div className="container mx-auto  relative">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Что дает{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text ">
              платформа
            </span>
          </h2>
          <p className="mt-4 text-foreground-muted">
            Каждый участник получает именно то, что ему нужно для роста
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group relative bg-gradient-to-br from-sky-500/5 to-sky-500/0 border border-langing-border rounded-xl p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-sky-500/10 hover:border-sky-500/40"
            >
        <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-sky-500/5 via-transparent to-sky-500/5" />
              {/* Иконка с обводкой */}
              <div className="relative">
                <div className={`w-12 h-12 rounded-xl bg-icon-landing-blue  border border border-langing-border flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`w-6 h-6 text-landing-blue`} />
                </div>
              </div>
              
              {/* Заголовок */}
              <h3 className={`text-xl font-semibold  text-foreground-muted  mb-2`}> {feature.title} </h3>
              
              {/* Описание */}
              <p className="text-foreground-muted leading-relaxed group-hover:text-foreground transition-colors">{feature.description}</p>
              
            
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}