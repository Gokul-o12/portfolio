import React, { useEffect, useRef } from 'react';

const About = () => {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('slide-up');
          entry.target.style.animationPlayState = 'running';
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { value: '2K–5K', label: 'docs/month' },
    { value: '~87%', label: 'CV Accuracy' },
    { value: '10+', label: 'Supervisors Automated' }
  ];

  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16">
          About <span className="gradient-text-teal-violet">Me</span>
        </h2>

        <div ref={ref} className="grid md:grid-cols-2 gap-12 items-center slide-up">
          {/* Left: Avatar */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-64 h-64 rounded-2xl bg-gradient-teal-violet p-1">
                <div className="w-full h-full rounded-xl bg-slate-900 flex items-center justify-center">
                  <span className="text-7xl font-bold gradient-text-teal-violet">GT</span>
                </div>
              </div>
              <div className="absolute inset-0 rounded-2xl bg-gradient-teal-violet opacity-0 hover:opacity-10 transition-opacity" />
            </div>
          </div>

          {/* Right: Content */}
          <div className="space-y-6">
            <p className="text-lg text-slate-300 leading-relaxed">
              I'm the sole AI/ML Engineer at <strong>Sholas Technologies, Erode</strong> — building and owning the complete ML lifecycle from data pipeline design to production deployment on Google Cloud Platform.
            </p>

            <p className="text-lg text-slate-300 leading-relaxed">
              I architect <strong>LLM pipelines</strong> that process thousands of enterprise documents monthly, deploy <strong>real-time computer vision models</strong>, and build <strong>voice AI agents</strong> that automate workforce workflows — all running live on GCP.
            </p>

            <p className="text-lg text-slate-300 leading-relaxed">
              <strong>B.E. Computer Science & Engineering</strong> from Nandha College of Technology, Erode (CGPA: 7.97/10). I believe in <strong>measurable AI</strong> — every model I ship comes with clear accuracy metrics, CI/CD pipelines, and zero production downtime.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-slate-800">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-3xl font-bold text-teal mb-1">{stat.value}</div>
                  <div className="text-sm text-slate-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;