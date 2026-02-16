import React, { useEffect, useState } from 'react';
import { Clock, ArrowRight, Search } from 'lucide-react';
import { supabase, BlogPost } from '../lib/supabase';

interface BlogProps {
  onNavigate: (page: string, params?: { slug: string }) => void;
}

export const Blog: React.FC<BlogProps> = ({ onNavigate }) => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('published', true)
      .order('published_at', { ascending: false });

    if (!error && data) {
      setPosts(data);
    }
    setLoading(false);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-light dark:bg-dark min-h-screen">
      {/* Hero Section */}
      <section className="py-20 md:py-32 relative overflow-hidden bg-dark text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/10 via-dark to-dark opacity-50"></div>
        <div className="absolute right-0 top-0 w-[600px] h-[600px] bg-brand-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>

        <div className="section-container relative z-10 text-center">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-sm font-medium fade-in">
            Thoughts & Insights
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white fade-in-up">
            Blog
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto fade-in-up animation-delay-200">
            Insights on building and managing offshore engineering teams.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 bg-light dark:bg-dark relative">
        <div className="section-container">
          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-10 w-10 border-t-2 border-brand-primary border-r-2 border-transparent"></div>
              <p className="text-light-secondary dark:text-dark-secondary mt-4">Loading insights...</p>
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-20 bg-light-secondary dark:bg-dark-secondary rounded-2xl border border-light-subtle dark:border-dark-subtle">
              <Search className="w-12 h-12 text-light-muted dark:text-dark-muted mx-auto mb-4" />
              <p className="text-lg text-light-secondary dark:text-dark-secondary">No blog posts yet. Check back soon!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {posts.map((post, i) => (
                <article
                  key={post.id}
                  className="bg-white dark:bg-dark-card rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-brand-primary/5 transition-all duration-300 cursor-pointer group border border-light-subtle dark:border-dark-subtle flex flex-col h-full hover:-translate-y-1"
                  onClick={() => onNavigate('blog-post', { slug: post.slug })}
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  {/* Visual Placeholder if no image (pattern) */}
                  <div className="h-48 bg-gradient-to-br from-light-secondary to-light dark:from-dark-secondary dark:to-dark relative overflow-hidden group-hover:opacity-90 transition-opacity">
                    <div className="absolute inset-0 bg-brand-primary/5 pattern-grid opacity-10"></div>
                    <div className="absolute bottom-4 left-4">
                      <span className="bg-brand-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-8 flex flex-col flex-grow">
                    <div className="flex items-center gap-3 text-xs text-light-muted dark:text-dark-muted mb-4">
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        {post.reading_time} min read
                      </span>
                      <span>•</span>
                      <span>{formatDate(post.published_at || post.created_at)}</span>
                    </div>

                    <h3 className="text-xl font-bold mb-3 text-light-primary dark:text-dark-primary group-hover:text-brand-primary transition-colors line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="text-light-secondary dark:text-dark-secondary mb-6 line-clamp-3 text-sm leading-relaxed flex-grow">
                      {post.excerpt}
                    </p>

                    <div className="mt-auto pt-6 border-t border-light-subtle dark:border-dark-subtle">
                      <span className="text-brand-primary text-sm font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                        Read Article <ArrowRight size={16} />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
