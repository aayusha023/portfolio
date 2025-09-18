import React, { useState, useEffect, useRef } from 'react';

const SectionTitle: React.FC<{ number: string, title: string }> = ({ number, title }) => (
    <h2 className="text-2xl md:text-3xl font-bold text-lightest mb-12 flex items-center justify-center whitespace-nowrap">
        <span className="text-accent font-mono text-xl md:text-2xl mr-4">{number}.</span>
        {title}
    </h2>
);

const About: React.FC = () => {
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
        id="about" 
        className={`py-24 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
        <SectionTitle number="01" title="About Me" />
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-start">
            <div className="md:col-span-3 space-y-4 text-lg text-light">
                <p>
                    Hello! I'm Aayusha, I'm a passionate software developer driven by the challenge of turning ideas into elegant, efficient solutions. My journey in web development has taught me the value of clean, maintainable code and the impact it can have in shaping user experiences.
                </p>
                <p>
                    I specialize in building full-stack applications, from designing responsive and intuitive interfaces with React and Next.js to implementing reliable server-side logic using Node.js and Python. My focus is on creating products that are not only functional but also deliver a seamless and engaging experience for users.
                </p>
                <p>
                   Beyond coding, I enjoy exploring emerging technologies, contributing to open-source projects, and constantly refining my skills. I take pride in crafting web experiences that combine modern design with robust functionality, with a particular passion for front-end development and user-centric interfaces.
                </p>
            </div>
            <div className="md:col-span-2 flex justify-center md:justify-end">
                <div className="relative w-64 h-64 md:w-72 md:h-72 group">
                    <div className="absolute inset-0 bg-accent rounded-md transform group-hover:translate-x-3 group-hover:translate-y-3 transition-transform duration-300"></div>
                    <img
                        src="https://i.postimg.cc/Y9WG4zK8/Whats-App-Image-2025-09-19-at-01-13-39-ded96b22.jpg"
                        width="300px" height="200px"
                        alt="Aayusha Dangal"
                        className="absolute inset-0 w-full h-full object-cover rounded-md z-10 filter grayscale group-hover:grayscale-0 transition-all duration-300"
                    />
                     <div className="absolute inset-0 bg-secondary/50 rounded-md z-20 group-hover:bg-transparent transition-all duration-300"></div>
                </div>
            </div>
        </div>
    </section>
  );
};

export default About;