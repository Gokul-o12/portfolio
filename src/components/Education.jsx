import React, { useEffect, useRef } from 'react';
import { GraduationCap } from 'lucide-react';

const Education = () => {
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

  return (
    <section id="education" className="py-24 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16">
          <span className="gradient-text-teal-violet">Education</span>
        </h2>

        <div ref={ref} className="surface-dark p-8 rounded-xl border border-slate-800 card-hover slide-up">
          <div className="flex items-start gap-6">
            <div className="text-teal">
              <GraduationCap size={40} />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white mb-2">
                B.E. Computer Science and Engineering
              </h3>
              <p className="text-teal text-lg font-semibold mb-3">
                Nandha College of Technology, Erode
              </p>
              <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-center gap-2 text-slate-400">
                <span>2020 – 2024</span>
                <span className="text-green-400 font-semibold">CGPA: 7.97 / 10</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;