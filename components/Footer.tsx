import React from 'react';
import { GithubIcon, LinkedInIcon } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary/70 py-16 px-6 text-center">
      <div className="max-w-4xl mx-auto">
        <h3 className="text-3xl md:text-4xl font-bold text-lightest mb-4">Let's Connect</h3>
        <p className="text-lg text-light mb-8 max-w-xl mx-auto">
          I'm always excited to discuss new projects, creative ideas, or opportunities to be part of an amazing team.
        </p>

        <a 
          href="mailto:dangalaayusha8@gmail.com"
          className="group font-mono text-lg bg-gradient-to-r from-accent to-accent-dark text-white px-8 py-4 rounded-md inline-flex items-center gap-3 font-semibold shadow-lg hover:shadow-xl hover:shadow-accent/30 transform hover:-translate-y-1 transition-all duration-300"
        >
          Say Hello
        </a>

        <div className="flex justify-center items-center space-x-6 my-10">
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-lightest bg-white p-3 rounded-full shadow-md hover:text-accent transform hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
          >
            <GithubIcon className="w-7 h-7" />
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-lightest bg-white p-3 rounded-full shadow-md hover:text-accent transform hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
          >
            <LinkedInIcon className="w-7 h-7" />
          </a>
        </div>
        
        <p className="text-sm font-mono text-light">
          Designed & Built by Aayusha Dangal
        </p>
        <p className="text-xs font-mono text-slate-500 mt-2">
          © {new Date().getFullYear()}. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;