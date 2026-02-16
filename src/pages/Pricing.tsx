import React from 'react';
import { ArrowRight, CheckCircle, X, Shield, Search, AlertCircle } from 'lucide-react';

interface PricingProps {
  onNavigate: (page: string) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onNavigate }) => {
  return (
    <div className="bg-light dark:bg-dark overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-32 px-6">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-primary/5 rounded-full blur-3xl -z-10 translate-x-1/4 -translate-y-1/4"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-medium mb-8 fade-in">
            <span className="w-2 h-2 rounded-full bg-brand-primary"></span>
            <span>Transparent Model</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-8 text-light-primary dark:text-dark-primary leading-tight fade-in-up">
            How Pricing Works
          </h1>
          <p className="text-lg md:text-xl text-light-secondary dark:text-dark-secondary leading-relaxed max-w-3xl mx-auto fade-in-up animation-delay-200">
            Our pricing is designed to support long-term engineering teams, not short-term staffing. Instead of charging per hour or per placement, engagements are structured around stable teams with clear ownership and shared responsibility for continuity.
          </p>
          <p className="text-lg text-light-muted dark:text-dark-muted leading-relaxed max-w-3xl mx-auto mt-6 fade-in-up animation-delay-400">
            This page explains how pricing is structured, what responsibilities are covered, and how change and risk are handled over time.
          </p>
        </div>
      </section>

      {/* Engagement Structure */}
      <section className="py-24 px-6 bg-light-secondary dark:bg-dark-secondary relative">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white dark:bg-gray-900 border-l-4 border-brand-primary rounded-r-xl shadow-lg p-8 md:p-12 mb-12 transform hover:-translate-y-1 transition-transform duration-300">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-light-primary dark:text-dark-primary">
              How Engagements Are Structured
            </h2>
            <div className="space-y-6">
              <p className="text-xl text-brand-deep dark:text-brand-primary font-semibold">
                Engagements are structured as monthly, team-based retainers.
              </p>
              <p className="text-lg text-light-secondary dark:text-dark-secondary leading-relaxed">
                You are not paying for individual engineers or tracked hours. You are investing in a team setup designed to remain healthy, aligned, and effective as your product evolves.
              </p>
              <p className="text-lg text-light-secondary dark:text-dark-secondary leading-relaxed">
                This structure allows teams to operate with stability while giving you flexibility to scale intentionally over time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ownership Section */}
      <section className="py-24 px-6 bg-light dark:bg-dark relative">
        <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl -z-10 -translate-y-1/2"></div>

        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-light-primary dark:text-dark-primary">
              Ownership & Commercial Boundaries
            </h2>
            <p className="text-lg text-light-secondary dark:text-dark-secondary max-w-3xl mx-auto">
              Clear ownership is central to how pricing works. Responsibilities are explicit from day one, which prevents hidden assumptions and downstream friction.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">

            {/* We Own Card */}
            <div className="bg-white dark:bg-dark-card p-8 rounded-xl border-2 border-brand-primary/20 shadow-xl shadow-brand-primary/5 hover:border-brand-primary/40 transition-colors relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-primary to-brand-deep"></div>
              <div className="mb-8">
                <span className="block text-xs font-bold text-brand-primary tracking-widest uppercase mb-2">What</span>
                <h3 className="text-3xl md:text-4xl font-bold text-light-primary dark:text-dark-primary">
                  We Own
                </h3>
              </div>
              <ul className="space-y-4">
                {[
                  "Engineering-led hiring and screening",
                  "Structured onboarding and early team stabilization",
                  "Ongoing team health and retention support",
                  "HR operations and local coordination",
                  "Feedback loops and escalation handling",
                  "Continuity support during team changes"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 p-2 rounded-lg hover:bg-light-secondary dark:hover:bg-dark-secondary/50 transition-colors">
                    <div className="mt-2 w-1.5 h-1.5 rounded-full bg-brand-primary flex-shrink-0"></div>
                    <span className="text-light-secondary dark:text-dark-secondary">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* You Own Card */}
            <div className="bg-white dark:bg-dark-card p-8 rounded-xl border-2 border-brand-primary/20 shadow-xl shadow-brand-primary/5 hover:border-brand-primary/40 transition-colors relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-primary to-brand-deep"></div>
              <div className="mb-8">
                <span className="block text-xs font-bold text-brand-primary tracking-widest uppercase mb-2">What</span>
                <h3 className="text-3xl md:text-4xl font-bold text-light-primary dark:text-dark-primary">
                  You Own
                </h3>
              </div>
              <ul className="space-y-4">
                {[
                  "Product roadmap and priorities",
                  "Technical architecture and engineering decisions",
                  "Sprint planning and delivery execution",
                  "Code quality, timelines, and outcomes"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 p-2 rounded-lg hover:bg-light-secondary dark:hover:bg-dark-secondary/50 transition-colors">
                    <div className="mt-2 w-1.5 h-1.5 rounded-full bg-brand-primary flex-shrink-0"></div>
                    <span className="text-light-secondary dark:text-dark-secondary">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="text-center text-light-muted dark:text-dark-muted mt-12 max-w-2xl mx-auto italic border-t border-light-subtle dark:border-dark-subtle pt-8">
            This separation ensures pricing reflects operational responsibility, not delivery control.
          </p>
        </div>
      </section>

      {/* Risk Section */}
      <section className="py-24 px-6 bg-light-secondary dark:bg-dark-secondary">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <div className="md:w-1/3">
              <div className="bg-brand-primary/10 p-6 rounded-2xl inline-block mb-6">
                <Shield className="w-12 h-12 text-brand-primary" />
              </div>
              <h2 className="text-3xl font-bold mb-4 text-light-primary dark:text-dark-primary">
                How Risk Is Handled Over Time
              </h2>
              <p className="text-light-secondary dark:text-dark-secondary leading-relaxed mb-4">
                Offshore risk doesn't show up all at once — it appears gradually as teams grow, people change, or expectations drift.
              </p>
              <p className="text-brand-deep dark:text-brand-primary font-semibold">
                Our pricing model accounts for this reality.
              </p>
            </div>

            <div className="md:w-2/3 space-y-6">
              {[
                "Team growth is handled intentionally, without disrupting culture or expectations",
                "Changes are managed within the engagement, not through ad-hoc renegotiation",
                "Replacements prioritize knowledge transfer and continuity",
                "Decisions are based on patterns and fit, not isolated incidents"
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start bg-light dark:bg-dark p-4 rounded-xl border border-light-subtle dark:border-dark-subtle">
                  <div className="w-8 h-8 rounded-full bg-light-secondary dark:bg-dark-secondary flex items-center justify-center text-brand-primary font-bold text-sm flex-shrink-0">
                    {i + 1}
                  </div>
                  <span className="text-light-secondary dark:text-dark-secondary pt-1">{item}</span>
                </div>
              ))}
              <div className="bg-brand-primary/5 p-6 rounded-xl mt-6 border border-brand-primary/10">
                <p className="text-light-primary dark:text-dark-primary font-medium">
                  The goal is to protect momentum and avoid the cost — operational and emotional — of constant resets.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transparency Section */}
      <section className="py-24 px-6 bg-light dark:bg-dark">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-light-primary dark:text-dark-primary">
            Pricing Transparency
          </h2>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: <Search />, text: "No hidden fees" },
              { icon: <AlertCircle />, text: "No surprise charges" },
              { icon: <Shield />, text: "No sudden pricing shifts without discussion" }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center p-6 bg-light-secondary dark:bg-dark-secondary rounded-xl hover:shadow-md transition-shadow">
                <div className="text-brand-primary mb-4">{item.icon}</div>
                <span className="text-light-primary dark:text-dark-primary font-medium">{item.text}</span>
              </div>
            ))}
          </div>

          {/* <div className="bg-light-secondary dark:bg-dark-secondary p-8 rounded-2xl inline-block max-w-3xl">
            <p className="text-light-secondary dark:text-dark-secondary leading-relaxed mb-4">
              Pricing is discussed openly once team structure, roles, and expectations are clear.
            </p>
            <p className="text-brand-deep dark:text-brand-primary font-bold mb-4 uppercase text-sm tracking-wide">
              There are:
            </p>
            <p className="text-light-secondary dark:text-dark-secondary leading-relaxed">
              Most teams fall into predictable monthly ranges once scope and composition are defined, but pricing is never reduced to a generic plan or per-engineer rate on the website.
            </p>
          </div> */}
        </div>
      </section>

      {/* Fit Section */}
      <section className="py-24 px-6 bg-light-secondary dark:bg-dark-secondary">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-light-primary dark:text-dark-primary text-center">
            Is This a Good Fit?
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            {/* Good Fit */}
            <div className="bg-white dark:bg-dark p-8 rounded-xl border-t-4 border-brand-primary shadow-lg">
              <h3 className="text-2xl font-bold mb-6 text-brand-primary">This pricing model works best if:</h3>
              <ul className="space-y-4">
                {[
                  "You are building a long-term engineering team",
                  "You value stability and continuity over short-term cost optimization",
                  "You want to avoid managing offshore people operations yourself"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="text-brand-primary mt-1 flex-shrink-0" size={20} />
                    <span className="text-light-secondary dark:text-dark-secondary">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Not Fit */}
            <div className="bg-white dark:bg-dark p-8 rounded-xl border-t-4 border-light-subtle dark:border-dark-subtle shadow-lg">
              <h3 className="text-2xl font-bold mb-6 text-light-muted dark:text-dark-muted">It is not designed for:</h3>
              <ul className="space-y-4">
                {[
                  "Freelance or short-term staffing",
                  "Hourly or task-based engagements",
                  "Delivery outsourcing models"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <X className="text-light-muted dark:text-dark-muted mt-1 flex-shrink-0" size={20} />
                    <span className="text-light-secondary dark:text-dark-secondary text-light-muted dark:text-dark-muted">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="text-center text-light-secondary dark:text-dark-secondary mt-12 font-medium">
            Clarity here leads to healthier engagements on both sides.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-dark to-dark-secondary text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            See if our pricing model fits your team.
          </h2>
          <p className="text-lg text-gray-500 mb-10 leading-relaxed">
            If you're planning to scale engineering capacity and want a clear, stable commercial structure, let's talk through your needs and team composition.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="btn-primary text-lg px-8 py-4 shadow-xl shadow-brand-primary/20 hover:shadow-brand-primary/40 inline-flex items-center gap-2"
          >
            See if our managed model fits
            <ArrowRight size={20} />
          </button>
        </div>
      </section>
    </div>
  );
};
