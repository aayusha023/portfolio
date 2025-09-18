import React, { useState, useEffect, useRef } from 'react';
import type { Project } from '../types';
import { PROJECTS, GithubIcon, ExternalLinkIcon } from '../constants';

const SectionTitle: React.FC<{ number: string, title: string }> = ({ number, title }) => (
    <h2 className="text-2xl md:text-3xl font-bold text-lightest mb-12 flex items-center justify-center whitespace-nowrap">
        <span className="text-accent font-mono text-xl md:text-2xl mr-4">{number}.</span>
        {title}
    </h2>
);

const ProjectCard: React.FC<{ project: Project; isVisible: boolean; delay: number }> = ({ project, isVisible, delay }) => (
    <div 
        className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        style={{ transitionDelay: `${delay}ms` }}
    >
        <div className="bg-primary rounded-lg shadow-xl overflow-hidden group flex flex-col h-full transition-transform duration-300 hover:-translate-y-2 border border-slate-200 hover:border-accent/50 hover:shadow-2xl">
            <div className="relative overflow-hidden">
                <img src={project.imageUrl} alt={project.title} className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105" />
                <div className="absolute inset-0 bg-slate-900/30 group-hover:bg-transparent transition-colors duration-300"></div>
            </div>

            <div className="p-6 flex flex-col flex-grow bg-secondary/50">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold text-lightest group-hover:text-accent transition-colors duration-300">{project.title}</h3>
                    <div className="flex items-center space-x-4 text-light">
                        {project.sourceUrl && (
                            <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors duration-300">
                                <GithubIcon />
                            </a>
                        )}
                        {project.liveUrl && (
                            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors duration-300">
                                <ExternalLinkIcon />
                            </a>
                        )}
                    </div>
                </div>
                <p className="text-md flex-grow text-light">{project.description}</p>
                <div className="mt-4 pt-4 border-t border-slate-200/80">
                    <ul className="flex flex-wrap gap-2">
                        {project.tags.map(tag => (
                            <li key={tag} className="text-xs font-mono text-accent bg-accent/10 px-2 py-1 rounded">
                                {tag}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    </div>
);

const Projects: React.FC = () => {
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
        <section id="projects" className="py-24" ref={sectionRef}>
             <div className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <SectionTitle number="03" title="Things I've Built" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                {PROJECTS.map((project, index) => (
                    <ProjectCard key={index} project={project} isVisible={isVisible} delay={index * 200} />
                ))}
            </div>
        </section>
    );
};

export default Projects;