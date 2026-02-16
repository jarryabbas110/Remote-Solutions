import React, { useEffect, useState } from 'react';
import { Clock, ArrowLeft, Calendar, User } from 'lucide-react';
import { supabase, BlogPost as BlogPostType } from '../lib/supabase';

interface BlogPostProps {
  slug: string;
  onNavigate: (page: string) => void;
}

export const BlogPost: React.FC<BlogPostProps> = ({ slug, onNavigate }) => {
  const [post, setPost] = useState<BlogPostType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPost();
  }, [slug]);

  const fetchPost = async () => {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('slug', slug)
      .eq('published', true)
      .maybeSingle();

    if (!error && data) {
      setPost(data);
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

  if (loading) {
    return (
      <div className="py-20">
        <div className="section-container text-center">
          <p className="text-light-secondary dark:text-dark-secondary">Loading post...</p>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="py-20">
        <div className="section-container text-center">
          <h1 className="text-3xl font-bold mb-4">Post Not Found</h1>
          <p className="text-light-secondary dark:text-dark-secondary mb-8">
            The blog post you're looking for doesn't exist.
          </p>
          <button onClick={() => onNavigate('blog')} className="btn-primary">
            Back to Blog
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
            onClick={() => onNavigate('blog')}
            className="flex items-center gap-2 text-brand-primary hover:opacity-80 transition-opacity mb-8"
          >
            <ArrowLeft size={20} />
            Back to Blog
          </button>

          <article className="max-w-3xl mx-auto">
            <div className="mb-6">
              <span className="bg-brand-primary/10 text-brand-primary px-4 py-2 rounded-full text-sm font-medium">
                {post.category}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {post.title}
            </h1>

            <div className="flex flex-wrap gap-6 text-light-secondary dark:text-dark-secondary mb-8">
              <span className="flex items-center gap-2">
                <User size={18} />
                {post.author}
              </span>
              <span className="flex items-center gap-2">
                <Calendar size={18} />
                {formatDate(post.published_at || post.created_at)}
              </span>
              <span className="flex items-center gap-2">
                <Clock size={18} />
                {post.reading_time} min read
              </span>
            </div>
          </article>
        </div>
      </section>

      <section className="py-20 bg-light dark:bg-dark">
        <div className="section-container">
          <article className="max-w-3xl mx-auto prose prose-lg dark:prose-invert">
            <div
              className="whitespace-pre-wrap text-light-primary dark:text-dark-primary leading-relaxed"
              style={{ fontSize: '1.125rem', lineHeight: '1.75' }}
            >
              {post.content}
            </div>
          </article>
        </div>
      </section>

      <section className="py-20 bg-light-secondary dark:bg-dark-secondary">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Want to Learn More?</h2>
            <p className="text-light-secondary dark:text-dark-secondary mb-8">
              Explore how we can help build your dedicated offshore team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => onNavigate('contact')} className="btn-primary">
                Get in Touch
              </button>
              <button onClick={() => onNavigate('blog')} className="btn-secondary">
                Read More Articles
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
