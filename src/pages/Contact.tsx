import React, { useState } from 'react';
import { CheckCircle, Mail, MessageSquare, Sparkles } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface ContactProps {
  onNavigate: (page: string) => void;
}

export const Contact: React.FC<ContactProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const section1 = useScrollAnimation();
  const section2 = useScrollAnimation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="bg-light dark:bg-dark overflow-hidden">
      <section className="relative py-32 px-6">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-primary/5 rounded-full blur-3xl -z-10 translate-x-1/4 -translate-y-1/4"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-medium mb-8 fade-in">
            <Sparkles size={16} />
            <span>Let's Talk</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-8 text-light-primary dark:text-dark-primary leading-tight fade-in-up">
            Get Started Today
          </h1>
          <p className="text-lg md:text-xl text-light-secondary dark:text-dark-secondary leading-relaxed max-w-3xl mx-auto fade-in-up animation-delay-200">
            Not a sales pitch. Just an honest conversation about whether our managed team model makes sense for your company.
          </p>
        </div>
      </section>

      <section ref={section1.ref} className="py-20 bg-light dark:bg-dark">
        <div className="section-container">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
            <div className={section1.isVisible ? 'slide-in-left' : 'opacity-0'}>
              <h2 className="text-3xl font-bold mb-6">
                What This Model Is (and Isn't)
              </h2>

              <div className="space-y-6">
                <div className="glass-effect p-6 rounded-xl border-2 border-brand-primary">
                  <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                    This Model Works Well For:
                  </h3>
                  <ul className="space-y-2 text-light-secondary dark:text-dark-secondary">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="text-brand-primary mt-1 flex-shrink-0" size={18} />
                      <span>Early-stage to scaling tech companies</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="text-brand-primary mt-1 flex-shrink-0" size={18} />
                      <span>Teams planning 12+ month engagements</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="text-brand-primary mt-1 flex-shrink-0" size={18} />
                      <span>Companies who value stability over cost alone</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="text-brand-primary mt-1 flex-shrink-0" size={18} />
                      <span>Leaders willing to invest in team building</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="text-brand-primary mt-1 flex-shrink-0" size={18} />
                      <span>Organizations that want local operational support</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-light-secondary dark:bg-dark-secondary p-6 rounded-xl">
                  <h3 className="text-xl font-bold mb-3">This Model Doesn't Work For:</h3>
                  <ul className="space-y-2 text-light-secondary dark:text-dark-secondary">
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-1">✗</span>
                      <span>Short-term project work (less than 6 months)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-1">✗</span>
                      <span>Companies looking for quick staff augmentation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-1">✗</span>
                      <span>Teams seeking the absolute lowest cost option</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-1">✗</span>
                      <span>Organizations wanting shared resources</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-1">✗</span>
                      <span>Companies without clear product direction</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-4 p-4 bg-light-secondary dark:bg-dark-secondary rounded-xl">
                  <Mail className="text-brand-primary mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="font-bold mb-1">Email Us</h4>
                    <a
                      href="mailto:info@remotesolutionspk.com"
                      className="text-brand-primary hover:opacity-80"
                    >
                      info@remotesolutionspk.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-light-secondary dark:bg-dark-secondary rounded-xl">
                  <MessageSquare className="text-brand-primary mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="font-bold mb-1">What to Expect</h4>
                    <p className="text-light-secondary dark:text-dark-secondary text-sm">
                      We'll schedule a 30-minute call to understand your needs and determine if our model is a good fit—no hard sales, just an honest conversation.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className={section1.isVisible ? 'slide-in-right' : 'opacity-0'}>
              <div className="glass-effect p-8 rounded-xl sticky top-8">
                <h3 className="text-2xl font-bold mb-6">Get in Touch</h3>

                {submitted ? (
                  <div className="text-center py-12 fade-in">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-primary/10 rounded-full mb-6 scale-in">
                      <CheckCircle className="text-brand-primary" size={32} />
                    </div>
                    <h4 className="text-xl font-bold mb-3">Thank You!</h4>
                    <p className="text-light-secondary dark:text-dark-secondary mb-6">
                      We've received your message and will get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="btn-secondary"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block font-medium mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-light dark:border-dark bg-light dark:bg-dark focus:outline-none focus:ring-2 focus:ring-brand-primary transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block font-medium mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-light dark:border-dark bg-light dark:bg-dark focus:outline-none focus:ring-2 focus:ring-brand-primary transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="company" className="block font-medium mb-2">
                        Company
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-light dark:border-dark bg-light dark:bg-dark focus:outline-none focus:ring-2 focus:ring-brand-primary transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block font-medium mb-2">
                        Tell us about your needs *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-light dark:border-dark bg-light dark:bg-dark focus:outline-none focus:ring-2 focus:ring-brand-primary resize-none transition-all"
                      ></textarea>
                    </div>

                    <button type="submit" className="btn-primary w-full">
                      Send Message
                    </button>

                    <p className="text-sm text-center text-light-secondary dark:text-dark-secondary">
                      We'll respond within 24 hours
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section ref={section2.ref} className="py-20 bg-light-secondary dark:bg-dark-secondary">
        <div className="section-container">
          <div className={`max-w-3xl mx-auto text-center ${section2.isVisible ? 'fade-in-up' : 'opacity-0'}`}>
            <h2 className="text-2xl font-bold mb-4">Want to Learn More First?</h2>
            <p className="text-light-secondary dark:text-dark-secondary mb-8">
              Explore our resources to understand how we work.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => onNavigate('our-model')} className="btn-secondary">
                Our Models
              </button>
              <button onClick={() => onNavigate('pricing')} className="btn-secondary">
                Pricing
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
