import React, { useEffect, useRef } from 'react';
import { Calendar, MapPin, CircleCheck as CheckCircle } from 'lucide-react';

const Experience = () => {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('slide-up');
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const experience = {
    company: 'Sholas Technologies Private Limited',
    role: 'AI/ML Engineer',
    period: 'September 2024 – Present',
    location: 'Erode, Tamil Nadu',
    achievements: [
      'Architected LLM + NLP pipelines on GCP via FastAPI processing 2,000–5,000 documents/month with measurable accuracy gains through prompt engineering',
      'Engineered end-to-end ML pipelines across 3+ enterprise products as sole ML engineer maintaining zero production downtime',
      'Implemented GitHub Actions CI/CD automation for continuous ML model deployment across enterprise environments'
    ]
  };

  return (
    <section id="experience" className="py-24 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16">
          <span className="gradient-text-teal-violet">Experience</span>
        </h2>

        <div ref={ref} className="surface-dark p-8 rounded-xl border border-slate-800 card-hover slide-up">
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-white mb-2">{experience.role}</h3>
            <p className="text-teal text-lg font-semibold mb-4">{experience.company}</p>

            <div className="flex flex-col sm:flex-row gap-4 text-slate-400 mb-6">
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                <span>{experience.period}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>{experience.location}</span>
              </div>
            </div>
          </div>

          <div className="space-y-3 border-t border-slate-800 pt-6">
            {experience.achievements.map((achievement, idx) => (
              <div key={idx} className="flex gap-3">
                <CheckCircle size={20} className="text-teal flex-shrink-0 mt-1" />
                <p className="text-slate-300 leading-relaxed">{achievement}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;