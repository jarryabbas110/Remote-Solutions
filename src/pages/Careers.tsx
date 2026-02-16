import React, { useEffect, useState } from 'react';
import { Briefcase, MapPin, Clock, ArrowRight, Heart, Star, Users } from 'lucide-react';
import { supabase, JobPosting } from '../lib/supabase';

interface CareersProps {
  onNavigate: (page: string, params?: { slug: string }) => void;
}

export const Careers: React.FC<CareersProps> = ({ onNavigate }) => {
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    const { data, error } = await supabase
      .from('job_postings')
      .select('*')
      .eq('status', 'open')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setJobs(data);
    }
    setLoading(false);
  };

  return (
    <div className="bg-light dark:bg-dark min-h-screen">
      {/* Hero Section */}
      <section className="py-20 md:py-32 relative overflow-hidden bg-dark text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/20 via-blue-500/20 to-dark"></div>
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2300e0c8' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }}></div>
        </div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-brand-primary/20 to-transparent rounded-full blur-3xl"></div>

        <div className="section-container relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white fade-in-up">
            Join RemoteSolutions
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto fade-in-up animation-delay-200">
            Build your career with a team that values stability, growth, and long-term success.
          </p>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-20 bg-light dark:bg-dark relative">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-light-primary dark:text-dark-primary">
              Why Work With RemoteSolutions
            </h2>
            <p className="text-lg text-light-secondary dark:text-dark-secondary">
              We're not a traditional outsourcing firm. We build dedicated teams and invest in long-term careers.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-20">
            {[
              { icon: <Users size={32} />, title: "Dedicated Teams", desc: "Work exclusively with one client. Build deep product knowledge and meaningful relationships over years." },
              { icon: <Star size={32} />, title: "Career Growth", desc: "Clear growth paths, skill development, and opportunities to take on more responsibility as teams scale." },
              { icon: <Heart size={32} />, title: "Local Support", desc: "On-ground team that advocates for you, handles escalation, and ensures you have everything you need to succeed." }
            ].map((item, i) => (
              <div key={i} className="bg-light-secondary dark:bg-dark-secondary p-8 rounded-xl hover:-translate-y-2 transition-transform duration-300 border border-transparent hover:border-brand-primary/30 group">
                <div className="mb-6 text-brand-primary group-hover:scale-110 transition-transform">{item.icon}</div>
                <h3 className="text-xl font-bold mb-4 text-light-primary dark:text-dark-primary">{item.title}</h3>
                <p className="text-light-secondary dark:text-dark-secondary">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-light-primary dark:text-dark-primary">
              Our Engineering Culture
            </h2>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              {[
                { label: "Ownership", text: "You're a core team member, not a contractor. Your work matters and your voice is heard." },
                { label: "Quality", text: "We prioritize doing things right over doing things fast. Technical excellence matters." },
                { label: "Collaboration", text: "Daily interaction with your client team. Real-time problem solving and direct communication." },
                { label: "Long-term thinking", text: "Build for the future, not quick wins. Career development and skill growth are priorities." }
              ].map((item, i) => (
                <div key={i} className="bg-white dark:bg-dark-card p-6 rounded-xl shadow-sm border border-light-subtle dark:border-dark-subtle">
                  <strong className="block text-brand-primary text-lg mb-2">{item.label}</strong>
                  <span className="text-light-secondary dark:text-dark-secondary">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 bg-light-secondary dark:bg-dark-secondary relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/5 rounded-full blur-3xl"></div>
        <div className="section-container relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-light-primary dark:text-dark-primary">
              Open Positions
            </h2>
            <p className="text-lg text-light-secondary dark:text-dark-secondary">
              Join a team that's building something meaningful.
            </p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-brand-primary"></div>
              <p className="text-light-secondary dark:text-dark-secondary mt-4">Loading positions...</p>
            </div>
          ) : jobs.length === 0 ? (
            <div className="max-w-3xl mx-auto text-center">
              <div className="bg-light dark:bg-dark p-12 rounded-xl border border-light-subtle dark:border-dark-subtle shadow-lg">
                <h3 className="text-2xl font-bold mb-4 text-light-primary dark:text-dark-primary">No Open Positions Right Now</h3>
                <p className="text-light-secondary dark:text-dark-secondary mb-8 leading-relaxed">
                  We're always looking for exceptional talent. Send us your profile and we'll reach out when we have a role that matches your skills.
                </p>
                <a
                  href="mailto:careers@remotesolutions.com"
                  className="btn-primary inline-flex items-center gap-2"
                >
                  Send Your Profile
                  <ArrowRight size={20} />
                </a>
              </div>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto space-y-4">
              {jobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-white dark:bg-dark p-6 md:p-8 rounded-xl shadow-sm hover:shadow-lg hover:shadow-brand-primary/10 transition-all cursor-pointer group border border-transparent hover:border-brand-primary/30"
                  onClick={() => onNavigate('job-detail', { slug: job.slug })}
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold mb-3 text-light-primary dark:text-dark-primary group-hover:text-brand-primary transition-colors">
                        {job.title}
                      </h3>
                      <div className="flex flex-wrap gap-4 text-sm text-light-secondary dark:text-dark-secondary">
                        <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-secondary dark:bg-dark-secondary">
                          <Briefcase size={14} />
                          {job.department}
                        </span>
                        <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-secondary dark:bg-dark-secondary">
                          <MapPin size={14} />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-secondary dark:bg-dark-secondary">
                          <Clock size={14} />
                          {job.type}
                        </span>
                      </div>
                    </div>
                    <span className="flex items-center gap-2 text-brand-primary font-medium group-hover:gap-3 transition-all whitespace-nowrap">
                      View Details <ArrowRight size={20} />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-dark to-dark-secondary text-white text-center">
        <div className="section-container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Join Our Team?
            </h2>
            <p className="text-xl mb-8 text-gray-300">
              Apply to an open position or send us your profile for future opportunities.
            </p>
            <a
              href="mailto:careers@remotesolutions.com"
              className="btn-primary text-lg inline-flex items-center gap-2"
            >
              Get in Touch
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
