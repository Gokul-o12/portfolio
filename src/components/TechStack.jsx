import React, { useEffect, useRef } from 'react';
import { Brain, Eye, MessageSquare, Zap, Cloud, Code } from 'lucide-react';

const TechStack = () => {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const cards = entry.target.querySelectorAll('.tech-card');
          cards.forEach((card, idx) => {
            card.style.animationDelay = `${idx * 0.1}s`;
            card.classList.add('slide-up');
          });
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const domains = [
    {
      icon: Brain,
      title: 'AI & ML',
      skills: ['PyTorch', 'TensorFlow', 'scikit-learn', 'Hugging Face', 'LLMs', 'Prompt Engineering']
    },
    {
      icon: Eye,
      title: 'Computer Vision',
      skills: ['YOLOv8', 'OpenCV', 'Object Detection', 'Image Classification']
    },
    {
      icon: MessageSquare,
      title: 'NLP & LLMs',
      skills: ['LangChain', 'Ollama', 'OpenAI API', 'NLP Pipelines', 'Hugging Face']
    },
    {
      icon: Zap,
      title: 'Backend & APIs',
      skills: ['FastAPI', 'Spring Boot', 'REST APIs', 'Microservices', 'Python']
    },
    {
      icon: Cloud,
      title: 'Cloud & DevOps',
      skills: ['GCP', 'GitHub Actions', 'CI/CD', 'PostgreSQL', 'MySQL']
    },
    {
      icon: Code,
      title: 'Languages',
      skills: ['Python', 'Java', 'SQL', 'React.js']
    }
  ];

  return (
    <section id="skills" className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16">
          Tech <span className="gradient-text-teal-violet">Stack</span>
        </h2>

        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {domains.map((domain, idx) => {
            const Icon = domain.icon;
            return (
              <div
                key={idx}
                className="tech-card surface-dark p-6 rounded-xl border border-slate-800 hover:border-teal card-hover slide-up"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-teal">
                    <Icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-white">{domain.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {domain.skills.map((skill, sidx) => (
                    <span key={sidx} className="skill-chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechStack;