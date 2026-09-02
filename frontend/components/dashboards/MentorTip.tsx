import React from 'react';

const MentorTip= () => {
    return (
       <div className="bg-gradient-to-r from-accent/10 to-primary/10 rounded-lg p-4 border border-accent/20">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-accent">💡</span>
              <h3 className="font-semibold text-foreground text-sm">
                Совет от ментора
              </h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Отличный прогресс! Обратите внимание на覆盖率 тестов — сейчас он
              около 60%, хорошо бы поднять до 80%.
            </p>
            <p className="text-xs text-accent mt-2">
              — Алексей, ментор проекта
            </p>
          </div>
    );
}

export default MentorTip;
