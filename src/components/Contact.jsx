import React, { useState, useEffect, useRef } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Send } from 'lucide-react';

const Contact = () => {
  const ref = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [result, setResult] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const items = entry.target.querySelectorAll('.contact-item');
          items.forEach((item, idx) => {
            item.style.animationDelay = `${idx * 0.1}s`;
            item.classList.add('slide-up');
          });
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult('Sending...');
    const formDataToSend = new FormData();
    formDataToSend.append('access_key', '1f9b0667-8788-422e-811d-70e34703512a');
    formDataToSend.append('name', formData.name);
    formDataToSend.append('email', formData.email);
    formDataToSend.append('message', formData.message);

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formDataToSend
    });

    const data = await response.json();

    if (data.success) {
      setResult('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    } else {
      setResult('Failed to send message.');
    }
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'amgokult@gmail.com', href: 'mailto:amgokult@gmail.com' },
    { icon: Phone, label: 'Phone', value: '+91 63794 42739', href: 'tel:+916379442739' },
    { icon: MapPin, label: 'Location', value: 'Erode, Tamil Nadu, India', href: null },
    { icon: Github, label: 'GitHub', value: 'Gokul-012', href: 'https://github.com/Gokul-012' },
    { icon: Linkedin, label: 'LinkedIn', value: 'gokul-t', href: 'https://www.linkedin.com/in/gokul-t-5286182a3' }
  ];

  return (
    <section id="contact" className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-4">
          Get In <span className="gradient-text-teal-violet">Touch</span>
        </h2>
        <p className="text-center text-slate-400 mb-16 max-w-2xl mx-auto">
          Open to full-time AI/ML Engineer roles. Let's build something impactful together.
        </p>

        <div ref={ref} className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-4">
            {contactInfo.map((info, idx) => {
              const Icon = info.icon;
              const Element = info.href ? 'a' : 'div';
              return (
                <Element
                  key={idx}
                  href={info.href}
                  target={info.href && info.href.startsWith('http') ? '_blank' : undefined}
                  rel={info.href && info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="contact-item surface-dark p-4 rounded-lg border border-slate-800 hover:border-teal card-hover slide-up flex items-center gap-4"
                >
                  <div className="text-teal">
                    <Icon size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">{info.label}</p>
                    <p className="text-white font-semibold">{info.value}</p>
                  </div>
                </Element>
              );
            })}
          </div>

          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="surface-dark p-8 rounded-lg border border-slate-800 space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-teal transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-teal transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-teal transition-colors resize-none"
                  placeholder="Your message..."
                />
              </div>

              <button type="submit" className="w-full btn-primary">
                <Send size={18} />
                Send Message
              </button>

              {result && (
                <p className={`text-center text-sm ${result.includes('successfully') ? 'text-green-400' : 'text-red-400'}`}>
                  {result}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;