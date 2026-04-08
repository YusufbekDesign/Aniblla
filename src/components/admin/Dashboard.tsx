import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { Film, FolderOpen, TrendingUp, Star } from 'lucide-react';

interface Stats {
  totalAnime: number;
  totalCategories: number;
  ongoingAnime: number;
  averageRating: number;
}

export function Dashboard() {
  const [stats, setStats] = useState<Stats>({
    totalAnime: 0,
    totalCategories: 0,
    ongoingAnime: 0,
    averageRating: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [animeCount, categoryCount, ongoingCount, ratingAvg] = await Promise.all([
        supabase.from('anime').select('*', { count: 'exact', head: true }),
        supabase.from('categories').select('*', { count: 'exact', head: true }),
        supabase.from('anime').select('*', { count: 'exact', head: true }).eq('status', 'ongoing'),
        supabase.from('anime').select('rating'),
      ]);

      const avgRating =
        ratingAvg.data?.reduce((sum, item) => sum + item.rating, 0) /
          (ratingAvg.data?.length || 1) || 0;

      setStats({
        totalAnime: animeCount.count || 0,
        totalCategories: categoryCount.count || 0,
        ongoingAnime: ongoingCount.count || 0,
        averageRating: Number(avgRating.toFixed(1)),
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Anime',
      value: stats.totalAnime,
      icon: Film,
      color: 'bg-blue-500',
    },
    {
      title: 'Categories',
      value: stats.totalCategories,
      icon: FolderOpen,
      color: 'bg-green-500',
    },
    {
      title: 'Ongoing Series',
      value: stats.ongoingAnime,
      icon: TrendingUp,
      color: 'bg-orange-500',
    },
    {
      title: 'Average Rating',
      value: stats.averageRating,
      icon: Star,
      color: 'bg-yellow-500',
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{card.title}</p>
                  <p className="text-3xl font-bold text-gray-900">{card.value}</p>
                </div>
                <div className={`${card.color} p-3 rounded-lg`}>
                  <Icon className="text-white" size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Welcome to Admin Panel</h3>
        <p className="text-gray-600">
          Manage your anime content, categories, and monitor statistics from this dashboard.
        </p>
      </div>
    </div>
  );
}
