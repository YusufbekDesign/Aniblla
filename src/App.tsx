import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { HomePage } from './components/HomePage';
import { AuthPage } from './components/AuthPage';
import { AdminPage } from './components/AdminPage';

type Page = 'home' | 'login' | 'admin';

function AppContent() {
  const { user, loading, isAdmin } = useAuth();
  const [currentPage, setCurrentPage] = useState<Page>('home');

  useEffect(() => {
    if (!loading && !user && currentPage === 'admin') {
      setCurrentPage('login');
    }
  }, [user, loading, currentPage]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-gray-600 text-lg">Loading...</div>
      </div>
    );
  }

  if (currentPage === 'login') {
    return (
      <AuthPage
        onSuccess={() => {
          setCurrentPage('home');
        }}
      />
    );
  }

  if (currentPage === 'admin') {
    if (!user || !isAdmin) {
      setCurrentPage('home');
      return null;
    }
    return <AdminPage />;
  }

  return <HomePage onNavigate={setCurrentPage} />;
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
