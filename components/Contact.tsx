import React, { useState, useEffect, useRef } from 'react';
import { PaperPlaneIcon } from '../constants';

const SectionTitle: React.FC<{ number: string, title: string }> = ({ number, title }) => (
    <h2 className="text-2xl md:text-3xl font-bold text-lightest mb-4 flex flex-col items-center whitespace-nowrap">
        <span className="text-accent font-mono text-xl md:text-2xl mb-2">{number}.</span>
        {title}
    </h2>
);

const Contact: React.FC = () => {
  const [status, setStatus] = useState('');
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

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const formData = new FormData(e.target as HTMLFormElement);
      const data = Object.fromEntries(formData.entries());
      console.log('Form submitted:', data);
      
      setStatus('Thank you for your message!');
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setStatus(''), 5000);
  };

  return (
    <section 
        ref={sectionRef} 
        id="contact" 
        className={`py-24 text-center max-w-2xl mx-auto transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      <SectionTitle number="04" title="What's Next?" />
      <h3 className="text-4xl md:text-5xl font-bold text-lightest mb-4">Get In Touch</h3>
      <p className="text-lg mb-8 text-light">
        I'm currently open to new opportunities and my inbox is always open. Whether you have a question or just want to say hi, feel free to send me a message!
      </p>
      
      <form onSubmit={handleSubmit} className="w-full max-w-lg mx-auto text-left space-y-6">
        <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1">
                <label htmlFor="name" className="block text-sm font-medium text-light mb-2">Name</label>
                <input type="text" id="name" name="name" required className="w-full bg-secondary border border-slate-300 text-lightest rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-colors duration-300" />
            </div>
            <div className="flex-1">
                <label htmlFor="email" className="block text-sm font-medium text-light mb-2">Email</label>
                <input type="email" id="email" name="email" required className="w-full bg-secondary border border-slate-300 text-lightest rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-colors duration-300" />
            </div>
        </div>
        <div>
            <label htmlFor="message" className="block text-sm font-medium text-light mb-2">Message</label>
            <textarea id="message" name="message" rows={5} required className="w-full bg-secondary border border-slate-300 text-lightest rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-colors duration-300"></textarea>
        </div>
        <div className="text-center">
            <button type="submit" className="group font-mono text-lg bg-gradient-to-r from-accent to-accent-dark text-white px-8 py-3 rounded-md inline-flex items-center gap-3 font-semibold shadow-lg hover:shadow-xl hover:shadow-accent/30 transform hover:-translate-y-1 transition-all duration-300">
                Send Message
                <PaperPlaneIcon className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"/>
            </button>
        </div>
      </form>

      {status && <p className="mt-6 text-accent font-mono">{status}</p>}
    </section>
  );
};

export default Contact;