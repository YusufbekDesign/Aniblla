import { useState } from 'react';
import { AdminLayout } from './AdminLayout';
import { Dashboard } from './admin/Dashboard';
import { AnimeManager } from './admin/AnimeManager';
import { CategoryManager } from './admin/CategoryManager';

export function AdminPage() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'anime' | 'categories'>('dashboard');

  return (
    <AdminLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'dashboard' && <Dashboard />}
      {activeTab === 'anime' && <AnimeManager />}
      {activeTab === 'categories' && <CategoryManager />}
    </AdminLayout>
  );
}
