import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = [
    'AI/ML Engineer',
    'LLM Pipeline Architect',
    'Computer Vision Engineer',
    'Voice AI Builder'
  ];

  const skills = [
    'Python', 'LLM', 'YOLOv8', 'FastAPI', 'GCP', 'LangChain',
    'PyTorch', 'Hugging Face', 'OpenAI API', 'Twilio', 'Vapi', 'PostgreSQL'
  ];

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const speed = isDeleting ? 50 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else if (isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
      } else {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, roleIndex, isDeleting]);

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-4 py-32 pt-20 relative overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              width: Math.random() * 100 + 20 + 'px',
              height: Math.random() * 100 + 20 + 'px',
              animation: `float ${6 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: Math.random() * 2 + 's'
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Main heading */}
        <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tighter">
          <span className="gradient-text-teal-violet">GOKUL T</span>
        </h1>

        {/* Typing effect with role */}
        <div className="h-20 mb-8">
          <p className="text-2xl md:text-4xl font-semibold text-slate-300 mb-2">
            {displayText}
            <span className="animate-pulse">_</span>
          </p>
        </div>

        {/* Tagline */}
        <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          Building AI systems that run in production
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="#projects"
            className="btn-primary"
          >
            <span>View My Projects</span>
            <ExternalLink size={18} />
          </a>
          <a
            href="/src/assets/resume/Gokul.T.pdf"
            download
            className="btn-secondary"
          >
            <span>Download Resume</span>
          </a>
        </div>

        {/* Horizontally scrolling skill chips */}
        <div className="mb-12 overflow-hidden">
          <div className="chips-container">
            {[...skills, ...skills].map((skill, idx) => (
              <div
                key={idx}
                className="skill-chip mx-3 whitespace-nowrap"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>

        {/* Social links */}
        <div className="flex gap-6 justify-center">
          <a
            href="https://github.com/Gokul-012"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-teal transition-colors"
          >
            <Github size={28} />
          </a>
          <a
            href="https://www.linkedin.com/in/gokul-t-5286182a3"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-teal transition-colors"
          >
            <Linkedin size={28} />
          </a>
          <a
            href="mailto:amgokult@gmail.com"
            className="text-slate-400 hover:text-teal transition-colors"
          >
            <Mail size={28} />
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-pulse">
        <div className="text-slate-400 text-sm mb-2">Scroll to explore</div>
        <div className="text-teal animate-bounce">↓</div>
      </div>
    </section>
  );
};

export default Hero;