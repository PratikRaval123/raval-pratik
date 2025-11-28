import React, { useRef, useState, memo } from 'react';
import { SKILLS } from '../constants';

type SkillItem = (typeof SKILLS)[number];

const SkillLogo = memo(({ skill }: { skill: SkillItem }) => {
  const [failed, setFailed] = useState(false);

  if (!skill.icon || failed) {
    return (
      <span className="text-base font-semibold text-slate-500 dark:text-slate-300">
        {skill.name[0]}
      </span>
    );
  }

  return (
    <img
      src={skill.icon}
      alt={`${skill.name} logo`}
      className="w-8 h-8 object-contain"
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
});

SkillLogo.displayName = 'SkillLogo';

const Skills: React.FC = () => {
  const sliderRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: 'left' | 'right') => {
    if (!sliderRef.current) return;
    const amount = sliderRef.current.clientWidth * 0.8;
    sliderRef.current.scrollBy({
      left: direction === 'left' ? -amount : amount,
      behavior: 'smooth',
    });
  };

  return (
    <section id="skills" className="py-20 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between flex-wrap gap-6 mb-10">
          <div>
            <p className="uppercase tracking-[0.2em] text-xs font-semibold text-slate-500 dark:text-slate-400">
              Skillset
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
              Technical Skills
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mt-2">
              Logos and titles for the tools I use every day.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              aria-label="Scroll skills left"
              className="w-12 h-12 rounded-full border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-white hover:bg-accent hover:text-white transition-colors"
              onClick={() => handleScroll('left')}
            >
              ‹
            </button>
            <button
              aria-label="Scroll skills right"
              className="w-12 h-12 rounded-full border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-white hover:bg-accent hover:text-white transition-colors"
              onClick={() => handleScroll('right')}
            >
              ›
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-primary via-primary/60 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-primary via-primary/60 to-transparent" />

          <div
            ref={sliderRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4"
          >
            {SKILLS.map((skill) => (
              <div
                key={skill.name}
                className="snap-start min-w-[190px] md:min-w-[220px] flex-shrink-0 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center mb-4 overflow-hidden">
                  <SkillLogo skill={skill} />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{skill.name}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{skill.category}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;