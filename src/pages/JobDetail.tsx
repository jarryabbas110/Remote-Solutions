import React, { useEffect, useState } from 'react';
import { Briefcase, MapPin, Clock, ArrowLeft } from 'lucide-react';
import { supabase, JobPosting } from '../lib/supabase';

interface JobDetailProps {
  slug: string;
  onNavigate: (page: string) => void;
}

export const JobDetail: React.FC<JobDetailProps> = ({ slug, onNavigate }) => {
  const [job, setJob] = useState<JobPosting | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJob();
  }, [slug]);

  const fetchJob = async () => {
    const { data, error } = await supabase
      .from('job_postings')
      .select('*')
      .eq('slug', slug)
      .eq('status', 'open')
      .maybeSingle();

    if (!error && data) {
      setJob(data);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="py-20">
        <div className="section-container text-center">
          <p className="text-light-secondary dark:text-dark-secondary">Loading job details...</p>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="py-20">
        <div className="section-container text-center">
          <h1 className="text-3xl font-bold mb-4">Job Not Found</h1>
          <p className="text-light-secondary dark:text-dark-secondary mb-8">
            This position is no longer available.
          </p>
          <button onClick={() => onNavigate('careers')} className="btn-primary">
            View Open Positions
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <section className="py-20 bg-light-secondary dark:bg-dark-secondary">
        <div className="section-container">
          <button
            onClick={() => onNavigate('careers')}
            className="flex items-center gap-2 text-brand-primary hover:opacity-80 transition-opacity mb-8"
          >
            <ArrowLeft size={20} />
            Back to Careers
          </button>

          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {job.title}
            </h1>

            <div className="flex flex-wrap gap-4 text-light-secondary dark:text-dark-secondary mb-8">
              <span className="flex items-center gap-2 bg-light dark:bg-dark px-4 py-2 rounded-lg">
                <Briefcase size={18} />
                {job.department}
              </span>
              <span className="flex items-center gap-2 bg-light dark:bg-dark px-4 py-2 rounded-lg">
                <MapPin size={18} />
                {job.location}
              </span>
              <span className="flex items-center gap-2 bg-light dark:bg-dark px-4 py-2 rounded-lg">
                <Clock size={18} />
                {job.type}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-light dark:bg-dark">
        <div className="section-container">
          <div className="max-w-3xl mx-auto space-y-12">
            <div>
              <h2 className="text-2xl font-bold mb-6">About the Role</h2>
              <div className="prose prose-lg dark:prose-invert max-w-none">
                <p className="whitespace-pre-wrap text-light-secondary dark:text-dark-secondary leading-relaxed">
                  {job.description}
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-6">Requirements</h2>
              <div className="prose prose-lg dark:prose-invert max-w-none">
                <p className="whitespace-pre-wrap text-light-secondary dark:text-dark-secondary leading-relaxed">
                  {job.requirements}
                </p>
              </div>
            </div>

            <div className="bg-brand-primary/10 dark:bg-brand-primary/5 p-8 rounded-xl border-2 border-brand-primary">
              <h3 className="text-xl font-bold mb-4">Ready to Apply?</h3>
              <p className="text-light-secondary dark:text-dark-secondary mb-6">
                Send your resume and a brief introduction to our careers team.
              </p>
              <a
                href={`mailto:careers@remotesolutions.com?subject=Application for ${job.title}`}
                className="btn-primary inline-block"
              >
                Apply Now
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-light-secondary dark:bg-dark-secondary">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Want to Learn More About RemoteSolutions?</h2>
            <p className="text-light-secondary dark:text-dark-secondary mb-8">
              Explore our approach to building dedicated offshore teams.
            </p>
            <button onClick={() => onNavigate('about')} className="btn-secondary">
              About Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
