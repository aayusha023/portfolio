import React, { useState, useEffect } from 'react';

const Logo = () => (
    <a href="#" aria-label="home" className="group text-accent transition duration-300">
      <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 10L24 38L36 10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-cyan-500 transition-colors duration-300"/>
        <path d="M18 24H30" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-cyan-500 transition-colors duration-300 transform group-hover:scale-x-125 origin-center"/>
      </svg>
    </a>
  );

const NavLink: React.FC<{ href: string; children: React.ReactNode; onClick: () => void }> = ({ href, children, onClick }) => (
  <a href={href} onClick={onClick} className="text-light hover:text-accent transition-colors duration-300 px-3 py-2 rounded-md text-sm font-medium">
    {children}
  </a>
);

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-primary/80 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="flex items-center justify-between h-20">
          <Logo />
          
          <nav className="hidden md:flex items-center space-x-2">
            {navLinks.map((link, index) => (
              <NavLink key={index} href={link.href} onClick={() => setIsOpen(false)}>
                <span className="text-accent font-mono text-xs mr-1">0{index + 1}.</span> {link.label}
              </NavLink>
            ))}
             <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="ml-4 font-mono text-sm relative inline-block text-accent px-4 py-2 rounded border border-accent overflow-hidden transition-all duration-300 ease-out hover:shadow-md hover:shadow-accent/30">
                <span className="absolute inset-0 bg-accent/10 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"></span>
                <span className="relative">Resume</span>
            </a>
          </nav>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-accent focus:outline-none z-50 relative w-8 h-8">
              <span className={`block absolute h-0.5 w-6 bg-current transform transition duration-500 ease-in-out ${isOpen ? 'rotate-45' : '-translate-y-1.5'}`}></span>
              <span className={`block absolute h-0.5 w-6 bg-current transform transition duration-500 ease-in-out ${isOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block absolute h-0.5 w-6 bg-current transform  transition duration-500 ease-in-out ${isOpen ? '-rotate-45' : 'translate-y-1.5'}`}></span>
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <div className={`md:hidden fixed top-0 right-0 h-full w-3/4 bg-secondary transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <nav className="flex flex-col items-center justify-center h-full space-y-8">
            {navLinks.map((link, index) => (
              <a key={index} href={link.href} onClick={() => setIsOpen(false)} className="text-lightest text-lg hover:text-accent transition-colors duration-300 flex flex-col items-center">
                  <span className="text-accent font-mono text-sm">0{index+1}.</span>
                  {link.label}
              </a>
            ))}
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="mt-6 font-mono text-base border border-accent text-accent px-8 py-3 rounded hover:bg-accent/10 transition-colors duration-300">
              Resume
            </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;