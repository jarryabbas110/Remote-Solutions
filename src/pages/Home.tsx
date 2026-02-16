import React from 'react';
import { Shield, TrendingUp, Users, ArrowRight, Globe, Clock, CheckCircle, MapPin } from 'lucide-react';
import { Hero } from '../components/Hero';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="bg-light dark:bg-dark overflow-hidden">
      <Hero onNavigate={onNavigate} />



      {/* Section 2: What We Build (High Impact Banner) */}
      <section className="py-32 px-6 bg-brand-primary/5 dark:bg-gradient-to-br dark:from-dark dark:to-dark-secondary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 dark:opacity-10 mix-blend-overlay"></div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-brand-primary/10 dark:bg-white/10 backdrop-blur-sm border border-brand-primary/20 dark:border-white/10 text-brand-primary dark:text-white text-sm font-medium">
            Our Core Mission
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight text-light-primary dark:text-white">
            What We Build
          </h2>
          <p className="text-xl md:text-2xl text-light-secondary dark:text-gray-300 leading-relaxed font-light">
            We build engineering team infrastructure that turns offshore hiring into a long-term asset. Instead of rotating contractors or fragile setups, you get a dedicated team with clear expectations, local support, and continuity built in — so your engineers stay aligned, engaged, and effective as your product evolves.
          </p>
        </div>
      </section>

      {/* Section 3: What This Enables (Bento Grid) */}
      <section className="py-32 px-6 bg-light dark:bg-dark">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-light-primary dark:text-dark-primary">
              What This Enables
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Shield size={32} />}
              title="Built for Stability"
              description="Long-term team health, low churn, and preserved context — not rotating contractors."
              delay="0"
            />
            <FeatureCard
              icon={<TrendingUp size={32} />}
              title="Designed to Scale"
              description="Teams grow without breaking culture, expectations, or momentum."
              delay="100"
            />
            <FeatureCard
              icon={<Users size={32} />}
              title="Supported Locally"
              description="On-ground support ensures issues are surfaced early and handled fairly."
              delay="200"
            />
          </div>
        </div>
      </section>

      {/* Section 4: Why Pakistan Works (Global Hub) */}
      <section className="py-32 px-6 bg-light-secondary dark:bg-dark-secondary relative overflow-hidden">
        {/* Abstract Map Background */}
        <div className="absolute inset-0 opacity-5 dark:opacity-10 pointer-events-none">
          {/* <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 C 20 0 50 0 100 100 Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </svg> */}
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-light-primary dark:text-dark-primary">
              Why Pakistan Works
            </h2>
            <div className="h-1 w-20 bg-brand-primary mx-auto rounded-full mt-6"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="bg-white dark:bg-dark-card p-8 rounded-2xl shadow-xl border border-light-subtle dark:border-dark-subtle relative group hover:-translate-y-2 transition-transform">
              <div className="absolute -top-6 left-8 bg-brand-primary text-white p-3 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                <Globe size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4 mt-4 text-light-primary dark:text-dark-primary">Engineering Maturity</h3>
              <p className="text-light-secondary dark:text-dark-secondary leading-relaxed">
                Pakistan has experienced engineers who have worked with global product teams and understand ownership, communication, and real-world context.
              </p>
            </div>

            <div className="bg-white dark:bg-dark-card p-8 rounded-2xl shadow-xl border border-light-subtle dark:border-dark-subtle relative group hover:-translate-y-2 transition-transform">
              <div className="absolute -top-6 left-8 bg-blue-500 text-white p-3 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                <Clock size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4 mt-4 text-light-primary dark:text-dark-primary">Time Alignment</h3>
              <p className="text-light-secondary dark:text-dark-secondary leading-relaxed">
                Working hours naturally overlap with US and European teams, enabling collaboration and timely decisions without unhealthy schedules.
              </p>
            </div>

            <div className="bg-white dark:bg-dark-card p-8 rounded-2xl shadow-xl border border-light-subtle dark:border-dark-subtle relative group hover:-translate-y-2 transition-transform">
              <div className="absolute -top-6 left-8 bg-green-500 text-white p-3 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                <CheckCircle size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4 mt-4 text-light-primary dark:text-dark-primary">Team Stability</h3>
              <p className="text-light-secondary dark:text-dark-secondary leading-relaxed">
                Engineers here tend to value long-term team association. With structured onboarding and ongoing support, this results in lower churn and stronger continuity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: CTA */}
      <section className="py-32 px-6 bg-white dark:bg-dark relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center p-4 bg-brand-primary/10 rounded-full mb-8">
            <ArrowRight className="text-brand-primary w-6 h-6" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-light-primary dark:text-dark-primary leading-tight">
            This is where our work begins.
          </h2>
          <p className="text-xl text-light-secondary dark:text-dark-secondary leading-relaxed mb-12 max-w-2xl mx-auto">
            Not just by hiring engineers, but by building the conditions teams need to stay aligned, stable, and effective over time.
          </p>

          <button
            onClick={() => onNavigate('contact')}
            className="btn-primary text-lg px-10 py-5 shadow-2xl shadow-brand-primary/20 hover:shadow-brand-primary/40 inline-flex items-center gap-3 group"
          >
            Ready to build your dream team?
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>
    </div>
  );
};

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string; delay: string }> = ({ icon, title, description, delay }) => (
  <div
    className="bg-white dark:bg-dark-card p-8 rounded-2xl shadow-sm border border-light-subtle dark:border-dark-subtle hover:border-brand-primary/30 hover:shadow-xl transition-all group"
    style={{ animationDelay: `${delay}ms` }}
  >
    <div className="inline-flex items-center justify-center w-16 h-16 bg-light-secondary dark:bg-dark-secondary rounded-2xl mb-6 text-light-primary dark:text-dark-primary group-hover:scale-110 group-hover:bg-brand-primary group-hover:text-white transition-all duration-300">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3 text-light-primary dark:text-dark-primary group-hover:text-brand-primary transition-colors">{title}</h3>
    <p className="text-light-secondary dark:text-dark-secondary leading-relaxed">
      {description}
    </p>
  </div>
);


