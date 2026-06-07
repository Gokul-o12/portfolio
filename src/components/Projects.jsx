import React, { useEffect, useRef, useState } from 'react';
import { Github, ExternalLink, FileText, Phone, Leaf, TrendingUp } from 'lucide-react';

const Projects = () => {
  const ref = useRef(null);
  const [projects] = useState([
    {
      id: 1,
      icon: FileText,
      title: 'Paptra: AI Document Intelligence Platform',
      description: 'Engineered an end-to-end LLM + NLP extraction pipeline deployed on GCP via FastAPI. Processing 2,000–5,000 enterprise documents per month with measurable accuracy improvements through iterative prompt engineering.',
      impact: '2,000–5,000 docs/month',
      stack: ['Python', 'FastAPI', 'LangChain', 'OpenAI API', 'GCP', 'GitHub Actions'],
      github: 'https://github.com/Gokul-012',
      live: null
    },
    {
      id: 2,
      icon: Phone,
      title: 'AI Factory Supervisor: Voice Workforce Monitoring',
      description: 'Built an autonomous AI voice agent using Python, Twilio, and Vapi with real-time NLP workflows. Automates daily check-ins for 10+ factory supervisors, completely eliminating manual reporting overhead.',
      impact: '10+ Supervisors Automated',
      stack: ['Python', 'Twilio', 'Vapi', 'NLP', 'Prompt Engineering'],
      github: 'https://github.com/Gokul-012',
      live: null
    },
    {
      id: 3,
      icon: Leaf,
      title: 'AgriScan AI: Crop Disease Detection',
      description: 'YOLOv8 computer vision model achieving ~87% detection accuracy across 5+ crop disease classes. End-to-end cloud deployment on GCP with PostgreSQL backend for real-time agricultural monitoring.',
      impact: '~87% Detection Accuracy',
      stack: ['Python', 'YOLOv8', 'OpenCV', 'GCP', 'PostgreSQL'],
      github: 'https://github.com/Gokul-012',
      live: null
    },
    {
      id: 4,
      icon: TrendingUp,
      title: 'Expense Tracker: Full Stack Finance App',
      description: 'Full-stack finance management application with React.js frontend and Spring Boot REST API backend. Features expense categorization and interactive spending visualization dashboards.',
      impact: 'Full Stack',
      stack: ['React.js', 'Spring Boot', 'Java', 'MySQL', 'Maven'],
      github: 'https://github.com/Gokul-012',
      live: null
    }
  ]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const cards = entry.target.querySelectorAll('.project-card');
          cards.forEach((card, idx) => {
            card.style.animationDelay = `${idx * 0.1}s`;
            card.classList.add('slide-up');
          });
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-4">
          Featured <span className="gradient-text-teal-violet">Projects</span>
        </h2>
        <p className="text-center text-slate-400 mb-16 max-w-2xl mx-auto">
          A showcase of my AI/ML systems deployed to production
        </p>

        <div ref={ref} className="grid md:grid-cols-2 gap-6">
          {projects.map((project, idx) => {
            const Icon = project.icon;
            return (
              <div
                key={project.id}
                className="project-card surface-dark rounded-xl overflow-hidden border border-slate-800 hover:border-teal card-hover slide-up flex flex-col"
              >
                {/* Header with icon and impact badge */}
                <div className="p-6 border-b border-slate-800 bg-gradient-to-r from-slate-900 to-slate-800/50">
                  <div className="flex items-start justify-between mb-3">
                    <div className="text-teal">
                      <Icon size={32} />
                    </div>
                    <span className="impact-badge">{project.impact}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                </div>

                {/* Body */}
                <div className="p-6 flex-1">
                  <p className="text-slate-300 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech, sidx) => (
                      <span key={sidx} className="skill-chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-slate-800 flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 btn-primary text-center"
                  >
                    <Github size={18} className="inline mr-2" />
                    Code
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 btn-secondary text-center"
                    >
                      <ExternalLink size={18} className="inline mr-2" />
                      Live
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;