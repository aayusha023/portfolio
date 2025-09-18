import React, { useState, useEffect, useRef } from 'react';
import { SKILLS } from '../constants';

const SectionTitle: React.FC<{ number: string, title: string }> = ({ number, title }) => (
    <h2 className="text-2xl md:text-3xl font-bold text-lightest mb-12 flex items-center justify-center whitespace-nowrap">
        <span className="text-accent font-mono text-xl md:text-2xl mr-4">{number}.</span>
        {title}
    </h2>
);

const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState(SKILLS[0].title);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
        ([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.unobserve(sectionRef.current!);
            }
        },
        { threshold: 0.1 }
    );

    if (sectionRef.current) {
        observer.observe(sectionRef.current);
    }

    return () => {
        if (sectionRef.current) {
            observer.unobserve(sectionRef.current);
        }
    };
  }, []);


  return (
    <section 
        ref={sectionRef} 
        id="skills" 
        className={`py-24 text-center transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      <SectionTitle number="02" title="Skills & Technologies" />
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        <div className="flex flex-wrap justify-center space-x-2 md:space-x-4 mb-8 border-b-2 border-slate-200">
          {SKILLS.map((category) => (
            <button
              key={category.title}
              onClick={() => setActiveTab(category.title)}
              className={`font-mono px-4 py-3 text-sm md:text-base transition-colors duration-300 focus:outline-none ${activeTab === category.title ? 'text-accent border-b-2 border-accent -mb-0.5' : 'text-light hover:text-lightest'}`}
            >
              {category.title}
            </button>
          ))}
        </div>

        <div className="w-full mt-4">
          {SKILLS.map((category) => (
            <div key={category.title} className={`${activeTab === category.title ? 'block' : 'hidden'}`}>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="flex flex-col items-center justify-center p-4 bg-secondary rounded-lg shadow-md transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl border border-transparent hover:border-accent/50 cursor-pointer">
                    <div className="w-16 h-16 flex items-center justify-center">
                      {skill.icon}
                    </div>
                    <span className="mt-3 text-md font-medium text-lightest">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;