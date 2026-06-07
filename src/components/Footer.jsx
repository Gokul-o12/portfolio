import React from 'react';
import { Github, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-slate-800 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-400">
            © 2025 Gokul T. Built with React + Tailwind + Vite.
          </p>

          <div className="flex gap-4">
            <a
              href="https://github.com/Gokul-012"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-teal transition-colors"
            >
              <Github size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/gokul-t-5286182a3"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-teal transition-colors"
            >
              <Linkedin size={24} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;