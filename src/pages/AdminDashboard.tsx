import React, { useState, useEffect } from 'react';
import { LogOut, Plus, Edit, Trash2, FileText, Briefcase } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase, BlogPost, JobPosting } from '../lib/supabase';

interface AdminDashboardProps {
  onLogout: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<'blogs' | 'jobs'>('blogs');
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [editingJob, setEditingJob] = useState<JobPosting | null>(null);
  const [showBlogForm, setShowBlogForm] = useState(false);
  const [showJobForm, setShowJobForm] = useState(false);
  const { signOut } = useAuth();

  const [blogForm, setBlogForm] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    author: 'RemoteSolutions Team',
    category: 'General',
    reading_time: 5,
    published: false
  });

  const [jobForm, setJobForm] = useState({
    title: '',
    slug: '',
    department: '',
    location: 'Pakistan (Remote)',
    type: 'Full-time',
    description: '',
    requirements: '',
    status: 'open'
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const [blogsResult, jobsResult] = await Promise.all([
      supabase.from('blog_posts').select('*').order('created_at', { ascending: false }),
      supabase.from('job_postings').select('*').order('created_at', { ascending: false })
    ]);

    if (blogsResult.data) setBlogs(blogsResult.data);
    if (jobsResult.data) setJobs(jobsResult.data);
    setLoading(false);
  };

  const handleLogout = async () => {
    await signOut();
    onLogout();
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  };

  const saveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      ...blogForm,
      slug: blogForm.slug || generateSlug(blogForm.title),
      published_at: blogForm.published ? new Date().toISOString() : null,
      updated_at: new Date().toISOString()
    };

    if (editingBlog) {
      await supabase.from('blog_posts').update(data).eq('id', editingBlog.id);
    } else {
      await supabase.from('blog_posts').insert([data]);
    }

    resetBlogForm();
    fetchData();
  };

  const saveJob = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      ...jobForm,
      slug: jobForm.slug || generateSlug(jobForm.title),
      updated_at: new Date().toISOString()
    };

    if (editingJob) {
      await supabase.from('job_postings').update(data).eq('id', editingJob.id);
    } else {
      await supabase.from('job_postings').insert([data]);
    }

    resetJobForm();
    fetchData();
  };

  const deleteBlog = async (id: string) => {
    if (confirm('Are you sure you want to delete this blog post?')) {
      await supabase.from('blog_posts').delete().eq('id', id);
      fetchData();
    }
  };

  const deleteJob = async (id: string) => {
    if (confirm('Are you sure you want to delete this job posting?')) {
      await supabase.from('job_postings').delete().eq('id', id);
      fetchData();
    }
  };

  const editBlog = (blog: BlogPost) => {
    setEditingBlog(blog);
    setBlogForm({
      title: blog.title,
      slug: blog.slug,
      excerpt: blog.excerpt,
      content: blog.content,
      author: blog.author,
      category: blog.category,
      reading_time: blog.reading_time,
      published: blog.published
    });
    setShowBlogForm(true);
  };

  const editJob = (job: JobPosting) => {
    setEditingJob(job);
    setJobForm({
      title: job.title,
      slug: job.slug,
      department: job.department,
      location: job.location,
      type: job.type,
      description: job.description,
      requirements: job.requirements,
      status: job.status
    });
    setShowJobForm(true);
  };

  const resetBlogForm = () => {
    setBlogForm({
      title: '',
      slug: '',
      excerpt: '',
      content: '',
      author: 'RemoteSolutions Team',
      category: 'General',
      reading_time: 5,
      published: false
    });
    setEditingBlog(null);
    setShowBlogForm(false);
  };

  const resetJobForm = () => {
    setJobForm({
      title: '',
      slug: '',
      department: '',
      location: 'Pakistan (Remote)',
      type: 'Full-time',
      description: '',
      requirements: '',
      status: 'open'
    });
    setEditingJob(null);
    setShowJobForm(false);
  };

  return (
    <div className="min-h-screen bg-light dark:bg-dark">
      <header className="bg-light-secondary dark:bg-dark-secondary border-b border-light dark:border-dark">
        <div className="section-container">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <img src="/logo-2-2.jpg" alt="RemoteSolutions" className="h-10" />
              <span className="font-bold">Admin Dashboard</span>
            </div>
            <button onClick={handleLogout} className="btn-secondary flex items-center gap-2">
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="section-container py-8">
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab('blogs')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${activeTab === 'blogs'
                ? 'bg-brand-primary text-dark-contrast'
                : 'bg-light-secondary dark:bg-dark-secondary'
              }`}
          >
            <FileText size={20} />
            Blog Posts
          </button>
          <button
            onClick={() => setActiveTab('jobs')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${activeTab === 'jobs'
                ? 'bg-brand-primary text-dark-contrast'
                : 'bg-light-secondary dark:bg-dark-secondary'
              }`}
          >
            <Briefcase size={20} />
            Job Postings
          </button>
        </div>

        {activeTab === 'blogs' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Blog Posts</h2>
              <button
                onClick={() => setShowBlogForm(!showBlogForm)}
                className="btn-primary flex items-center gap-2"
              >
                <Plus size={20} />
                {showBlogForm ? 'Cancel' : 'New Post'}
              </button>
            </div>

            {showBlogForm && (
              <form onSubmit={saveBlog} className="bg-light-secondary dark:bg-dark-secondary p-6 rounded-xl mb-8">
                <h3 className="text-xl font-bold mb-4">
                  {editingBlog ? 'Edit Blog Post' : 'Create New Blog Post'}
                </h3>
                <div className="grid gap-4">
                  <input
                    type="text"
                    placeholder="Title"
                    value={blogForm.title}
                    onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                    required
                    className="px-4 py-2 rounded-lg border border-light dark:border-dark bg-light dark:bg-dark"
                  />
                  <input
                    type="text"
                    placeholder="Slug (auto-generated if empty)"
                    value={blogForm.slug}
                    onChange={(e) => setBlogForm({ ...blogForm, slug: e.target.value })}
                    className="px-4 py-2 rounded-lg border border-light dark:border-dark bg-light dark:bg-dark"
                  />
                  <textarea
                    placeholder="Excerpt"
                    value={blogForm.excerpt}
                    onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                    required
                    rows={2}
                    className="px-4 py-2 rounded-lg border border-light dark:border-dark bg-light dark:bg-dark"
                  />
                  <textarea
                    placeholder="Content"
                    value={blogForm.content}
                    onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                    required
                    rows={10}
                    className="px-4 py-2 rounded-lg border border-light dark:border-dark bg-light dark:bg-dark"
                  />
                  <div className="grid md:grid-cols-3 gap-4">
                    <input
                      type="text"
                      placeholder="Author"
                      value={blogForm.author}
                      onChange={(e) => setBlogForm({ ...blogForm, author: e.target.value })}
                      className="px-4 py-2 rounded-lg border border-light dark:border-dark bg-light dark:bg-dark"
                    />
                    <input
                      type="text"
                      placeholder="Category"
                      value={blogForm.category}
                      onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                      className="px-4 py-2 rounded-lg border border-light dark:border-dark bg-light dark:bg-dark"
                    />
                    <input
                      type="number"
                      placeholder="Reading time (minutes)"
                      value={blogForm.reading_time}
                      onChange={(e) => setBlogForm({ ...blogForm, reading_time: parseInt(e.target.value) })}
                      className="px-4 py-2 rounded-lg border border-light dark:border-dark bg-light dark:bg-dark"
                    />
                  </div>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={blogForm.published}
                      onChange={(e) => setBlogForm({ ...blogForm, published: e.target.checked })}
                      className="w-4 h-4"
                    />
                    <span>Published</span>
                  </label>
                  <div className="flex gap-4">
                    <button type="submit" className="btn-primary">
                      {editingBlog ? 'Update' : 'Create'} Post
                    </button>
                    <button type="button" onClick={resetBlogForm} className="btn-secondary">
                      Cancel
                    </button>
                  </div>
                </div>
              </form>
            )}

            <div className="space-y-4">
              {blogs.map((blog) => (
                <div key={blog.id} className="bg-light-secondary dark:bg-dark-secondary p-6 rounded-xl">
                  <div className="flex justify-between items-start">
                    <div className="flex-grow">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-bold">{blog.title}</h3>
                        {blog.published ? (
                          <span className="bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 px-2 py-1 rounded text-xs">
                            Published
                          </span>
                        ) : (
                          <span className="bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400 px-2 py-1 rounded text-xs">
                            Draft
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-light-secondary dark:text-dark-secondary">{blog.excerpt}</p>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button onClick={() => editBlog(blog)} className="p-2 hover:bg-light dark:hover:bg-dark rounded">
                        <Edit size={18} />
                      </button>
                      <button onClick={() => deleteBlog(blog.id)} className="p-2 hover:bg-light dark:hover:bg-dark rounded text-red-500">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'jobs' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Job Postings</h2>
              <button
                onClick={() => setShowJobForm(!showJobForm)}
                className="btn-primary flex items-center gap-2"
              >
                <Plus size={20} />
                {showJobForm ? 'Cancel' : 'New Job'}
              </button>
            </div>

            {showJobForm && (
              <form onSubmit={saveJob} className="bg-light-secondary dark:bg-dark-secondary p-6 rounded-xl mb-8">
                <h3 className="text-xl font-bold mb-4">
                  {editingJob ? 'Edit Job Posting' : 'Create New Job Posting'}
                </h3>
                <div className="grid gap-4">
                  <input
                    type="text"
                    placeholder="Job Title"
                    value={jobForm.title}
                    onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
                    required
                    className="px-4 py-2 rounded-lg border border-light dark:border-dark bg-light dark:bg-dark"
                  />
                  <input
                    type="text"
                    placeholder="Slug (auto-generated if empty)"
                    value={jobForm.slug}
                    onChange={(e) => setJobForm({ ...jobForm, slug: e.target.value })}
                    className="px-4 py-2 rounded-lg border border-light dark:border-dark bg-light dark:bg-dark"
                  />
                  <div className="grid md:grid-cols-3 gap-4">
                    <input
                      type="text"
                      placeholder="Department"
                      value={jobForm.department}
                      onChange={(e) => setJobForm({ ...jobForm, department: e.target.value })}
                      required
                      className="px-4 py-2 rounded-lg border border-light dark:border-dark bg-light dark:bg-dark"
                    />
                    <input
                      type="text"
                      placeholder="Location"
                      value={jobForm.location}
                      onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
                      className="px-4 py-2 rounded-lg border border-light dark:border-dark bg-light dark:bg-dark"
                    />
                    <input
                      type="text"
                      placeholder="Type"
                      value={jobForm.type}
                      onChange={(e) => setJobForm({ ...jobForm, type: e.target.value })}
                      className="px-4 py-2 rounded-lg border border-light dark:border-dark bg-light dark:bg-dark"
                    />
                  </div>
                  <textarea
                    placeholder="Job Description"
                    value={jobForm.description}
                    onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })}
                    required
                    rows={6}
                    className="px-4 py-2 rounded-lg border border-light dark:border-dark bg-light dark:bg-dark"
                  />
                  <textarea
                    placeholder="Requirements"
                    value={jobForm.requirements}
                    onChange={(e) => setJobForm({ ...jobForm, requirements: e.target.value })}
                    required
                    rows={6}
                    className="px-4 py-2 rounded-lg border border-light dark:border-dark bg-light dark:bg-dark"
                  />
                  <select
                    value={jobForm.status}
                    onChange={(e) => setJobForm({ ...jobForm, status: e.target.value })}
                    className="px-4 py-2 rounded-lg border border-light dark:border-dark bg-light dark:bg-dark"
                  >
                    <option value="open">Open</option>
                    <option value="closed">Closed</option>
                  </select>
                  <div className="flex gap-4">
                    <button type="submit" className="btn-primary">
                      {editingJob ? 'Update' : 'Create'} Job
                    </button>
                    <button type="button" onClick={resetJobForm} className="btn-secondary">
                      Cancel
                    </button>
                  </div>
                </div>
              </form>
            )}

            <div className="space-y-4">
              {jobs.map((job) => (
                <div key={job.id} className="bg-light-secondary dark:bg-dark-secondary p-6 rounded-xl">
                  <div className="flex justify-between items-start">
                    <div className="flex-grow">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-bold">{job.title}</h3>
                        {job.status === 'open' ? (
                          <span className="bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 px-2 py-1 rounded text-xs">
                            Open
                          </span>
                        ) : (
                          <span className="bg-gray-100 dark:bg-gray-900/20 text-gray-700 dark:text-gray-400 px-2 py-1 rounded text-xs">
                            Closed
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-light-secondary dark:text-dark-secondary">
                        {job.department} • {job.location} • {job.type}
                      </p>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button onClick={() => editJob(job)} className="p-2 hover:bg-light dark:hover:bg-dark rounded">
                        <Edit size={18} />
                      </button>
                      <button onClick={() => deleteJob(job.id)} className="p-2 hover:bg-light dark:hover:bg-dark rounded text-red-500">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
