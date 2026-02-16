import React from 'react';
import { ArrowRight, CheckCircle, Search, Layers, Activity, AlertTriangle, ShieldCheck, TrendingUp, BrainCircuit, Zap } from 'lucide-react';

interface OurModelProps {
  onNavigate: (page: string) => void;
}

export const OurModel: React.FC<OurModelProps> = ({ onNavigate }) => {
  return (
    <div className="bg-light dark:bg-dark overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-32 px-6">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-primary/5 to-transparent -z-10"></div>
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-light-secondary dark:bg-dark-secondary border border-light-subtle dark:border-dark-subtle text-sm font-medium mb-8 fade-in">
            <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse"></span>
            <span>The Framework</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-8 text-light-primary dark:text-dark-primary leading-tight fade-in-up">
            Engineering Team Infrastructure™
          </h1>
          <p className="text-lg md:text-xl text-light-secondary dark:text-dark-secondary leading-relaxed max-w-3xl mx-auto fade-in-up animation-delay-200">
            Offshore hiring only becomes an advantage when it's supported by the right structure. Our model is designed to turn individual hires into stable, long-term engineering teams by focusing on ownership, early alignment, and ongoing team health — not just recruitment.
          </p>
        </div>
      </section>

      {/* Pillar 1: Hiring */}
      <section className="py-24 px-6 bg-light dark:bg-dark relative">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center justify-center w-12 h-12 bg-brand-primary/10 rounded-xl text-brand-primary">
                <Search size={24} />
              </div>
              <h2 className="text-3xl font-bold text-light-primary dark:text-dark-primary">Pillar 1: Engineering-Led Hiring</h2>
            </div>

            <p className="text-xl text-brand-deep dark:text-brand-primary mb-6 font-semibold">
              Strong teams start with the right hiring bar.
            </p>
            <p className="text-light-secondary dark:text-dark-secondary leading-relaxed mb-8">
              Hiring decisions are defined and guided by experienced engineering leaders, not recruiters alone. Evaluation goes beyond technical ability to assess how engineers think, communicate, and take ownership in real product environments.
            </p>

            <ul className="space-y-4">
              {[
                "Engineering-defined hiring standards",
                "Evaluation beyond coding: ownership, communication, context handling",
                "Assessing long-term fit, not short-term availability"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="text-brand-primary mt-1 flex-shrink-0" size={20} />
                  <span className="text-light-secondary dark:text-dark-secondary">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="order-1 md:order-2 relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/20 to-transparent rounded-2xl blur-2xl -z-10"></div>
            <div className="bg-light-secondary dark:bg-dark-secondary p-8 rounded-2xl border border-light-subtle dark:border-dark-subtle shadow-xl">
              {/* Visual Representation of Hiring Funnel */}
              <div className="space-y-4">
                <div className="p-4 bg-light dark:bg-dark rounded-xl border border-brand-primary/20 flex justify-between items-center">
                  <span className="text-sm font-medium">Sourcing</span>
                  <div className="h-2 w-24 bg-brand-primary/20 rounded-full"></div>
                </div>
                <div className="p-4 bg-light dark:bg-dark rounded-xl border border-brand-primary/40 flex justify-between items-center ml-4">
                  <span className="text-sm font-medium">Technical Vetting</span>
                  <div className="h-2 w-24 bg-brand-primary/40 rounded-full"></div>
                </div>
                <div className="p-4 bg-light dark:bg-dark rounded-xl border border-brand-primary flex justify-between items-center ml-8 shadow-lg shadow-brand-primary/10">
                  <span className="text-sm font-bold text-brand-primary">Engineering Fit</span>
                  <CheckCircle size={16} className="text-brand-primary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillar 2: Stabilization */}
      <section className="py-24 px-6 bg-light-secondary dark:bg-dark-secondary">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="bg-white dark:bg-dark-card p-8 rounded-2xl border border-light-subtle dark:border-dark-subtle shadow-xl">
              {/* Visual Timeline */}
              <div className="relative border-l-2 border-blue-600/30 dark:border-blue-400/30 pl-8 space-y-8 my-4">
                <div className="relative">
                  <span className="absolute -left-[41px] bg-blue-600 dark:bg-blue-400 w-5 h-5 rounded-full border-4 border-white dark:border-dark-card"></span>
                  <h4 className="text-sm font-bold">Day 1</h4>
                  <p className="text-xs text-light-muted dark:text-dark-muted">Expectations Set</p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[41px] bg-blue-600 dark:bg-blue-400 w-5 h-5 rounded-full border-4 border-white dark:border-dark-card"></span>
                  <h4 className="text-sm font-bold">Day 15</h4>
                  <p className="text-xs text-light-muted dark:text-dark-muted">Communication Norms</p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[41px] bg-blue-600 dark:bg-blue-400 w-5 h-5 rounded-full border-4 border-white dark:border-dark-card animate-pulse"></span>
                  <h4 className="text-sm font-bold">Day 30</h4>
                  <p className="text-xs text-light-muted dark:text-dark-muted">Full Alignment</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-500/10 rounded-xl text-blue-500">
                <Layers size={24} />
              </div>
              <h2 className="text-3xl font-bold text-light-primary dark:text-dark-primary">Pillar 2: Team Stabilization</h2>
            </div>

            <p className="text-xl text-blue-600 dark:text-blue-400 mb-6 font-semibold">
              Most offshore teams don't fail at hiring — they drift early.
            </p>
            <p className="text-light-secondary dark:text-dark-secondary leading-relaxed mb-8">
              The first 30 days are intentionally structured to align expectations, establish communication norms, and surface issues while they are still easy to correct.
            </p>

            <ul className="space-y-4">
              {[
                "Structured onboarding",
                "Clear communication and working norms",
                "Explicit expectation alignment between client and team",
                "Early intervention when signals indicate misalignment"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0"></div>
                  <span className="text-light-secondary dark:text-dark-secondary">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Pillar 3: Ongoing Health */}
      <section className="py-24 px-6 bg-light dark:bg-dark relative">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center justify-center w-12 h-12 bg-green-500/10 rounded-xl text-green-500">
                <Activity size={24} />
              </div>
              <h2 className="text-3xl font-bold text-light-primary dark:text-dark-primary">Pillar 3: Ongoing Team Health</h2>
            </div>

            <p className="text-xl text-green-600 dark:text-green-400 mb-6 font-semibold">
              Stability is maintained, not assumed.
            </p>
            <p className="text-light-secondary dark:text-dark-secondary leading-relaxed mb-8">
              After onboarding, our involvement continues with a focus on maintaining team health as the team operates and grows. The goal is not to manage delivery, but to ensure the human and operational layer remains strong.
            </p>

            <ul className="space-y-4">
              {[
                "Availability and engagement signals",
                "Performance indicators (not delivery metrics)",
                "Ongoing feedback loops without micromanagement",
                "Fair interpretation of issues before replacement decisions"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="text-green-500 mt-1 flex-shrink-0" size={20} />
                  <span className="text-light-secondary dark:text-dark-secondary">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="order-1 md:order-2">
            <div className="bg-light-secondary dark:bg-dark-secondary p-8 rounded-2xl border border-light-subtle dark:border-dark-subtle shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-32 bg-green-500/10 blur-3xl rounded-full -mr-16 -mt-16"></div>
              <div className="space-y-6 relative z-10">
                <div className="flex items-center gap-4 p-4 bg-white dark:bg-dark rounded-xl shadow-sm">
                  <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg text-green-600 dark:text-green-400">
                    <Activity size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Health Monitor</p>
                    <p className="text-xs text-green-500">Systems Normal</p>
                  </div>
                </div>
                <div className="h-32 bg-light dark:bg-dark rounded-xl border border-light-subtle dark:border-dark-subtle flex items-end p-4 gap-2">
                  {[40, 65, 55, 80, 75, 90, 85].map((h, i) => (
                    <div key={i} style={{ height: `${h}%` }} className="flex-1 bg-green-500/20 rounded-t-sm hover:bg-green-500/40 transition-colors"></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillar 4: Risk */}
      <section className="py-24 px-6 bg-light-secondary dark:bg-dark-secondary">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="bg-white dark:bg-dark-card p-8 rounded-2xl border border-light-subtle dark:border-dark-subtle shadow-xl relative overflow-hidden">
              <div className="space-y-3 mb-8 relative z-10">
                {/* Normal Signals */}
                <div className="flex items-center justify-between p-3 rounded-lg border border-light-subtle dark:border-dark-subtle bg-light-secondary/50 dark:bg-dark-secondary/50 opacity-50">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    <span className="text-sm font-medium text-light-secondary dark:text-dark-secondary">Sprint Velocity</span>
                  </div>
                  <CheckCircle size={14} className="text-green-500" />
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg border border-light-subtle dark:border-dark-subtle bg-light-secondary/50 dark:bg-dark-secondary/50 opacity-50">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    <span className="text-sm font-medium text-light-secondary dark:text-dark-secondary">Code Quality</span>
                  </div>
                  <CheckCircle size={14} className="text-green-500" />
                </div>

                {/* Risk Signal */}
                <div className="relative p-4 rounded-xl border border-yellow-500 bg-white dark:bg-dark-card shadow-lg shadow-yellow-500/10 scale-105 transition-transform">
                  <div className="absolute top-0 right-0 w-2 h-2 bg-yellow-500 rounded-full animate-ping mr-2 mt-2"></div>
                  <div className="flex items-start justify-between relative z-10">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg text-yellow-600 dark:text-yellow-400">
                        <AlertTriangle size={20} />
                      </div>
                      <div>
                        <span className="text-sm font-bold text-light-primary dark:text-dark-primary block mb-0.5">Availability Gap</span>
                        <span className="text-xs text-yellow-600 dark:text-yellow-400 font-medium block">Pattern Detected</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-light-subtle dark:border-dark-subtle pt-2">
                    <span className="text-[10px] text-light-muted dark:text-dark-muted">Status:</span>
                    <span className="text-[10px] font-bold text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-900/20 px-2 py-0.5 rounded border border-yellow-200 dark:border-yellow-800">NEEDS ESCALATION</span>
                  </div>
                </div>
              </div>

              <div className="text-center border-t border-light-subtle dark:border-dark-subtle pt-4 relative z-10">
                <p className="text-xs text-light-muted dark:text-dark-muted font-mono tracking-widest">EARLY WARNING SYSTEM</p>
              </div>

              {/* Background Glow */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-32 bg-yellow-500/5 blur-3xl pointer-events-none"></div>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center justify-center w-12 h-12 bg-yellow-500/10 rounded-xl text-yellow-500">
                <AlertTriangle size={24} />
              </div>
              <h2 className="text-3xl font-bold text-light-primary dark:text-dark-primary">Pillar 4: Risk Visibility & Escalation</h2>
            </div>

            <p className="text-xl text-yellow-600 dark:text-yellow-400 mb-6 font-semibold">
              Problems should surface early — without panic.
            </p>
            <p className="text-light-secondary dark:text-dark-secondary leading-relaxed mb-8">
              Escalation is treated as a structural feature, not a failure. Instead of reacting to isolated incidents, we look for patterns that indicate deeper issues and address them before they impact delivery or trust.
            </p>

            <ul className="space-y-4">
              {[
                "Early surfacing of communication or expectation breakdowns",
                "Pattern-based escalation, not incident-driven reactions",
                "Clear boundaries: no delivery ownership, no hidden surprises"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="text-yellow-500 mt-1 flex-shrink-0" size={20} />
                  <span className="text-light-secondary dark:text-dark-secondary">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Success Section */}
      <section className="py-32 px-6 bg-light dark:bg-dark">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-light-primary dark:text-dark-primary">
              What This Model Enables
            </h2>
            <p className="text-light-secondary dark:text-dark-secondary">
              By combining these pillars, teams gain:
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: "Stability & Retention",
                description: "Long-term stability with lower churn"
              },
              {
                icon: TrendingUp,
                title: "Predictable Growth",
                description: "Predictable growth without disrupting momentum"
              },
              {
                icon: BrainCircuit,
                title: "Preserved Context",
                description: "Preserved knowledge and context over time"
              },
              {
                icon: Zap,
                title: "Reduced Load",
                description: "Reduced operational and people-management load"
              }
            ].map((item, i) => (
              <div key={i} className="bg-white dark:bg-dark-card p-6 rounded-2xl border border-light-subtle dark:border-dark-subtle shadow-lg hover:shadow-xl transition-all group hover:-translate-y-1">
                <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center text-brand-primary mb-4 group-hover:scale-110 transition-transform">
                  <item.icon size={24} />
                </div>
                <h3 className="text-lg font-bold text-light-primary dark:text-dark-primary mb-2">
                  {item.title}
                </h3>
                <p className="text-light-secondary dark:text-dark-secondary text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Long Term Success */}
      <section className="py-24 px-6 bg-light-secondary dark:bg-dark-secondary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-8 text-light-primary dark:text-dark-primary">
            What Success Looks Like Over Time
          </h2>
          <p className="text-xl text-brand-deep dark:text-brand-primary font-semibold mb-8">
            Success isn't measured by how fast engineers are hired.<br />
            It's measured by teams that grow alongside the product.
          </p>
          <p className="text-lg text-light-secondary dark:text-dark-secondary mb-8">
            Over time, successful engagements look like:
          </p>
          <div className="bg-white dark:bg-dark-card p-8 rounded-2xl border border-light-subtle dark:border-dark-subtle text-left inline-block">
            <ul className="space-y-4">
              {[
                "Engineers who see a future with the team, not just a contract",
                "Shared context and trust that compound instead of resetting",
                "Clients who stop worrying about offshore instability and focus on building"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="text-brand-primary mt-1 flex-shrink-0" size={20} />
                  <span className="text-light-secondary dark:text-dark-secondary">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTO Note */}
      <section className="py-20 px-6 bg-light dark:bg-dark">
        <div className="max-w-3xl mx-auto">
          <div className="border-l-4 border-brand-primary pl-8 py-2">
            <h3 className="text-2xl font-bold mb-4 text-light-primary dark:text-dark-primary">
              A Note for CTOs
            </h3>
            <p className="text-light-secondary dark:text-dark-secondary leading-relaxed text-lg">
              You retain full ownership of architecture, technical decisions, and delivery. Our responsibility is to ensure the team supporting you stays healthy, aligned, and dependable as your product evolves.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-gradient-to-br from-brand-primary/10 to-transparent">
        <div className="max-w-3xl mx-auto text-center">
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
