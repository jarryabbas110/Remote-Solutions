import { useState, useEffect } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { OurModel } from './pages/OurModel';
import { Pricing } from './pages/Pricing';
import { About } from './pages/About';
// import { Blog } from './pages/Blog';
// import { BlogPost } from './pages/BlogPost';
// import { Careers } from './pages/Careers';
// import { JobDetail } from './pages/JobDetail';
import { Contact } from './pages/Contact';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';

type Page =
  | 'home'
  | 'our-model'
  | 'pricing'
  | 'how-it-works'
  | 'why-pakistan'
  | 'about'
  // | 'blog'
  // | 'blog-post'
  // | 'careers'
  // | 'job-detail'
  | 'contact'
  | 'admin-login'
  | 'admin-dashboard';

interface RouteParams {
  slug?: string;
}

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [routeParams, setRouteParams] = useState<RouteParams>({});
  const { user, loading } = useAuth();

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash.startsWith('admin')) {
      if (hash === 'admin' || hash === 'admin-login') {
        setCurrentPage('admin-login');
      } else if (hash === 'admin-dashboard') {
        setCurrentPage('admin-dashboard');
      }
      // } else if (hash.startsWith('blog/')) {
      //   const slug = hash.replace('blog/', '');
      //   setCurrentPage('blog-post');
      //   setRouteParams({ slug });
      // } else if (hash.startsWith('jobs/')) {
      //   const slug = hash.replace('jobs/', '');
      //   setCurrentPage('job-detail');
      //   setRouteParams({ slug });
    } else if (hash) {
      setCurrentPage(hash as Page);
    }
  }, []);

  const navigate = (page: string, params?: RouteParams) => {
    setCurrentPage(page as Page);
    setRouteParams(params || {});

    if (page === 'blog-post' && params?.slug) {
      window.location.hash = `blog/${params.slug}`;
    } else if (page === 'job-detail' && params?.slug) {
      window.location.hash = `jobs/${params.slug}`;
    } else {
      window.location.hash = page === 'home' ? '' : page;
    }

    window.scrollTo(0, 0);
  };

  if (currentPage === 'admin-login') {
    if (loading) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <p>Loading...</p>
        </div>
      );
    }
    if (user) {
      navigate('admin-dashboard');
      return null;
    }
    return <AdminLogin onLoginSuccess={() => navigate('admin-dashboard')} />;
  }

  if (currentPage === 'admin-dashboard') {
    if (loading) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <p>Loading...</p>
        </div>
      );
    }
    if (!user) {
      navigate('admin-login');
      return null;
    }
    return <AdminDashboard onLogout={() => navigate('admin-login')} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={navigate} />;
      case 'our-model':
        return <OurModel onNavigate={navigate} />;
      case 'pricing':
        return <Pricing onNavigate={navigate} />;
      case 'about':
        return <About onNavigate={navigate} />;
      // case 'blog':
      //   return <Blog onNavigate={navigate} />;
      // case 'blog-post':
      //   return <BlogPost slug={routeParams.slug || ''} onNavigate={navigate} />;
      // case 'careers':
      //   return <Careers onNavigate={navigate} />;
      // case 'job-detail':
      //   return <JobDetail slug={routeParams.slug || ''} onNavigate={navigate} />;
      case 'contact':
        return <Contact onNavigate={navigate} />;
      default:
        return <Home onNavigate={navigate} />;
    }
  };

  return (
    <Layout currentPage={currentPage} onNavigate={navigate}>
      {renderPage()}
    </Layout>
  );
}

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;
