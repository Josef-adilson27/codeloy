"use client"
import { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa6';


type PropsType = { question: string, answer: string }

function FAQ({faqs}:{faqs:PropsType[]}) {

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="pb-20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Часто задаваемые{" "}
            <span className="bg-gradient-to-r from-sky-500 to-sky-400 bg-clip-text text-transparent">
              вопросы
            </span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Ответы на самые популярные вопросы о платформе для тимлидов
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-sky-500/20 rounded-lg transition-all duration-300 hover:border-sky-500/40 hover:shadow-lg hover:shadow-sky-500/10"
            >
              <button
                className="w-full p-4 flex justify-between items-center text-left"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <h3 className={`font-semibold text-foreground transition-colors ${
                  openIndex === index ? 'text-sky-500' : ''
                }`}>
                  {faq.question}
                </h3>
                <FaChevronDown
                  className={`w-5 h-5 text-muted-foreground transition-transform duration-300 flex-shrink-0 ml-4 ${
                    openIndex === index ? "rotate-180 text-sky-500" : ""
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="pb-4 px-4 text-muted-foreground text-sm animate-fadeIn">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
  
}


export default FAQ