import React from 'react';
import { Target, Shield, Heart, ArrowRight, TrendingUp, CheckCircle } from 'lucide-react';

interface AboutProps {
  onNavigate: (page: string) => void;
}

export const About: React.FC<AboutProps> = ({ onNavigate }) => {
  return (
    <div className="bg-light dark:bg-dark overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-32 px-6">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-primary/5 rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/4"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-3xl -z-10 -translate-x-1/3 translate-y-1/4"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-medium mb-8 fade-in">
            <span className="w-2 h-2 rounded-full bg-brand-primary"></span>
            <span>Reframing Offshore</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-12 text-light-primary dark:text-dark-primary leading-tight fade-in-up">
            Why We Exist
          </h1>

          <div className="max-w-3xl mx-auto space-y-8 text-lg md:text-xl leading-relaxed text-light-secondary dark:text-dark-secondary fade-in-up animation-delay-200">
            <p>
              We exist because offshore engineering teams fail for reasons that rarely show up on paper.
            </p>
            <p>
              Not because of a lack of talent — but because ownership, structure, and long-term thinking are missing once hiring is done. Founders and CTOs end up absorbing people problems they never intended to own, while teams quietly lose alignment and continuity.
            </p>
            <p className="text-light-primary dark:text-dark-primary font-semibold border-l-4 border-brand-primary pl-6">
              We built Remote Solutions to change that dynamic — by focusing on the operating conditions teams need to stay healthy, effective, and stable over time.
            </p>
          </div>
        </div>
      </section>

      {/* Operating Philosophy */}
      <section className="py-32 px-6 bg-light-secondary dark:bg-dark-secondary relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-light-primary dark:text-dark-primary">
              Our Operating Philosophy
            </h2>
            <p className="text-lg text-light-secondary dark:text-dark-secondary max-w-2xl mx-auto">
              Our philosophy guides every decision we make — from hiring to escalation to long-term team design.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <PhilosophyCard
              icon={<Target size={24} />}
              title="Clear Ownership"
              description="Everyone should know what they own and what they don't. Clear boundaries reduce friction, prevent silent failure, and build trust across distributed teams."
            />
            <PhilosophyCard
              icon={<TrendingUp size={24} />}
              title="Long-Term Thinking"
              description="Short-term fixes create long-term instability. We design teams with continuity, growth, and compounding context in mind — not just immediate output."
            />
            <PhilosophyCard
              icon={<Shield size={24} />}
              title="Operational Excellence"
              description="Good intentions don't scale. Structure does. We believe strong systems, clear standards, and thoughtful escalation are what keep teams functioning well as they grow."
            />
            <PhilosophyCard
              icon={<Heart size={24} />}
              title="Team-First Culture"
              description="Healthy teams are built on trust and support, not pressure. When engineers feel respected and backed, performance and retention follow naturally."
            />
          </div>
        </div>
      </section>

      {/* Operators Section */}
      <section className="py-32 px-6 bg-light dark:bg-dark">
        <div className="max-w-6xl mx-auto">
          <div className="bg-light-secondary dark:bg-dark-secondary rounded-2xl p-8 md:p-16 border border-light-subtle dark:border-dark-subtle">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-light-primary dark:text-dark-primary">
                  Built by Operators, Not Intermediaries
                </h2>
                <div className="h-1 w-20 bg-brand-primary rounded-full mb-8"></div>
                <p className="text-lg text-light-secondary dark:text-dark-secondary leading-relaxed">
                  Remote teams only work when the people supporting them have lived the complexity firsthand.
                </p>
              </div>
              <div className="space-y-6">
                <p className="text-lg text-light-secondary dark:text-dark-secondary leading-relaxed">
                  Our model is shaped by years of building, managing, and scaling engineering teams — not by recruitment theory or transactional placement incentives. We understand the tradeoffs, the failure modes, and the quiet signals that matter long before problems escalate.
                </p>
                <div className="bg-brand-primary/5 p-6 rounded-xl border border-brand-primary/10">
                  <p className="text-lg font-medium text-brand-primary">
                    That operational perspective is what allows us to stay involved meaningfully without interfering where we shouldn't.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Optimize For */}
      <section className="py-32 px-6 bg-light dark:bg-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 to-transparent opacity-50"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-light-primary dark:text-dark-primary">
              What We Optimize For
            </h2>
            <p className="text-lg text-light-secondary dark:text-dark-secondary">
              Our decisions are guided by a small set of priorities that compound over time.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <OptimizationCard title="Stability" description="Teams that last, with low churn and preserved context." delay="0" />
            <OptimizationCard title="Trust" description="Clear communication, predictable behavior, and no hidden surprises." delay="100" />
            <OptimizationCard title="Continuity" description="Knowledge, relationships, and momentum protected through growth and change." delay="200" />
            <OptimizationCard title="Long-Term Vision" description="Teams that grow alongside the product — not reset every year." delay="300" />
          </div>
        </div>
      </section>

      {/* Conclusion CTA */}
      <section className="py-32 px-6 bg-gradient-to-br from-dark to-dark-secondary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
            We believe successful offshore teams are not built — they are maintained.
          </h2>
          <p className="text-xl text-gray-300 leading-relaxed mb-12 max-w-2xl mx-auto">
            That belief shapes how we hire, how we support teams, and how we measure success over time.
          </p>

          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-8 mb-12 border border-white/10 inline-block text-left max-w-2xl">
            <div className="flex gap-4 mb-4">
              <CheckCircle className="text-brand-primary flex-shrink-0" size={24} />
              <p className="text-lg font-semibold">
                If this philosophy aligns with how you want to build teams, let's talk.
              </p>
            </div>
            <p className="text-gray-400 pl-10">
              We work best with founders and engineering leaders who value long-term stability over short-term shortcuts.
            </p>
          </div>

          <div>
            <button
              onClick={() => onNavigate('contact')}
              className="btn-primary text-lg px-10 py-4 shadow-xl shadow-brand-primary/20 hover:shadow-brand-primary/40"
            >
              See if our model fits
              <ArrowRight size={20} className="inline ml-2" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

const PhilosophyCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="bg-light dark:bg-dark p-8 rounded-xl border border-light-subtle dark:border-dark-subtle hover:border-brand-primary/50 transition-all hover:shadow-lg group">
    <div className="inline-flex items-center justify-center w-12 h-12 bg-brand-primary/10 rounded-full mb-6 text-brand-primary group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h3 className="text-2xl font-bold mb-4 text-light-primary dark:text-dark-primary">{title}</h3>
    <p className="text-light-secondary dark:text-dark-secondary leading-relaxed">
      {description}
    </p>
  </div>
);

const OptimizationCard: React.FC<{ title: string; description: string; delay: string }> = ({ title, description, delay }) => (
  <div
    className="bg-light-secondary dark:bg-dark-secondary p-8 rounded-xl text-center border-t-4 border-transparent hover:border-brand-primary transition-all hover:-translate-y-1"
    style={{ animationDelay: `${delay}ms` }}
  >
    <h3 className="text-xl font-bold mb-4 text-light-primary dark:text-dark-primary">{title}</h3>
    <p className="text-sm text-light-secondary dark:text-dark-secondary leading-relaxed">
      {description}
    </p>
  </div>
);
