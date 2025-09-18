import React, { useState, useEffect } from 'react';
import { ArrowRightIcon } from '../constants';

const Hero: React.FC = () => {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        const timeout = setTimeout(() => setIsMounted(true), 100);
        return () => clearTimeout(timeout);
    }, []);
    
    const one = <p className="text-accent font-mono mb-4 text-md md:text-lg tracking-wide">Hi, my name is</p>;
    const two = <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-lightest leading-tight">Aayusha Dangal.</h1>;
    const three = <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-light mt-3 leading-tight">I bring ideas to life.</h2>;
    const four = <p className="mt-8 max-w-xl mx-auto text-lg text-light">I’m a full-stack developer who loves turning ideas into experiences people actually enjoy. I build and sometimes design digital products, always aiming for something that’s accessible, human-centered, and easy to use.</p>;
    const five = (
        <div className="mt-10">
            <a href="#projects" className="group font-mono text-lg bg-gradient-to-r from-accent to-accent-dark text-white px-8 py-4 rounded-md inline-flex items-center gap-3 font-semibold shadow-lg hover:shadow-xl hover:shadow-accent/30 transform hover:-translate-y-1 transition-all duration-300">
                Check out my work!
                <ArrowRightIcon className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
        </div>
    );

    const items = [one, two, three, four, five];

  return (
    <section id="hero" className="min-h-screen flex flex-col items-center justify-center text-center gap-16 py-20">
        {/* Image Section */}
        <div className="flex justify-center items-center">
             <div className="relative w-64 h-64 sm:w-80 sm:h-80 group">
                {/* Prettier, more complex frame that is appealing by default */}
                {/* Outer soft gradient aura */}
                <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-accent/20 to-cyan-500/20 blur-lg opacity-75 group-hover:opacity-100 transition-opacity duration-500"></div>
            
                <div className="absolute -inset-2 square-full border-2 border-dashed border-accent/50 transition-transform duration-700 group-hover:rotate-180"></div>
                
                {/* The main image container with a solid border */}
                <div className="relative w-full h-full rounded-full overflow-hidden shadow-2xl border-4 border-primary/50 group-hover:border-accent/50 transition-colors duration-500">
                  <img src="https://i.postimg.cc/nrXFWHTz/aayushaaa.jpg" alt="My Portfolio Image" width="300" 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                </div>

                {/* Floating tech dots for extra appeal with default pulse animation */}
                <div className="absolute top-0 -right-4 w-5 h-5 bg-accent rounded-full opacity-75 animate-pulse transition-all duration-500 group-hover:top-4 group-hover:-right-2 group-hover:scale-125 group-hover:animate-none"></div>
                <div className="absolute bottom-8 -left-4 w-4 h-4 bg-cyan-500 rounded-full opacity-75 animate-pulse [animation-delay:0.5s] transition-all duration-500 group-hover:bottom-4 group-hover:-left-2 group-hover:scale-125 group-hover:animate-none"></div>
            </div>
        </div>
        
        {/* Text Section */}
        <div>
            {items.map((item, i) => (
                <div key={i} className={`transition-all duration-700 ease-out ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`} style={{ transitionDelay: `${i * 150}ms` }}>
                    {item}
                </div>
            ))}
        </div>
    </section>
  );
};

export default Hero;