import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Zap, Clock, Trophy, Star, Filter, Search, Code, Cpu, Cog } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../contexts/AuthContext';

const Exercises: React.FC = () => {
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [exercises, setExercises] = useState<Array<{
    id: string | number;
    slug?: string;
    title: string;
    description: string;
    category: string;
    difficulty: string;
    estimatedTime: string;
    xp: number;
    completed: boolean; // per-user (derived from progress)
    stars: number;
    attempts: number;
    successRate: number;
    tags: string[];
    image: string;
  }>>([]);

  const categories = [
    { id: 'all', name: 'Tous les exercices', icon: Zap },
    { id: 'simulation', name: 'Simulation', icon: Cpu },
    { id: 'programming', name: 'Programmation', icon: Code },
    { id: 'hardware', name: 'Matériel', icon: Cog }
  ];

  const difficulties = [
    { id: 'all', name: 'Toutes difficultés' },
    { id: 'easy', name: 'Facile' },
    { id: 'medium', name: 'Moyen' },
    { id: 'hard', name: 'Difficile' },
    { id: 'expert', name: 'Expert' }
  ];

  useEffect(() => {
    const fetchExercises = async () => {
      setLoading(true);
      setError(null);
      const { data, error } = await supabase
        .from('exercises')
        .select('*')
        .limit(60);

      if (error) {
        setError(error.message);
        setExercises([]);
      } else {
        // Debug: log number of rows returned
        // eslint-disable-next-line no-console
        console.log('[Exercises] rows returned:', (data ?? []).length);
        const formatEta = (eta: any): string => {
          const m = Number(eta);
          if (!Number.isFinite(m) || m <= 0) return '—';
          if (m % 60 === 0) return `${m / 60}h`;
          if (m > 60) return `${Math.floor(m / 60)}h${m % 60}m`;
          return `${m}m`;
        };
        // Build base exercise list
        const baseList = (data ?? []).map((e: any) => ({
          id: e.id,
          slug: e.slug,
          title: e.title ?? 'Sans titre',
          description: e.description ?? '',
          category: e.category ?? 'programming',
          difficulty: e.difficulty ?? 'medium',
          estimatedTime: e.estimated_time ?? formatEta(e.estimated_time_minutes),
          xp: e.reward_xp ?? e.xp ?? 0,
          completed: false, // will be overridden by per-user progress below
          stars: Number(e.rating ?? e.stars ?? 0),
          attempts: Number(e.attempts ?? 0),
          successRate: Number(e.success_rate ?? 0),
          tags: Array.isArray(e.tags) ? e.tags : [],
          image: e.cover_url ?? e.image_url ?? e.image ?? 'https://images.pexels.com/photos/1181359/pexels-photo-1181359.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
        }));

        // If logged in, fetch user's progress and merge
        if (user) {
          const { data: progressRows, error: progressError } = await supabase
            .from('exercise_progress')
            .select('exercise_id, status, completed_at')
            .eq('user_id', user.id);

          if (progressError) {
            // non-fatal: still show exercises
            // eslint-disable-next-line no-console
            console.warn('Failed to load exercise progress:', progressError.message);
            setExercises(baseList);
          } else {
            const completedSet = new Set(
              (progressRows ?? [])
                .filter((r: any) => r.status === 'completed' || r.completed_at)
                .map((r: any) => r.exercise_id)
            );
            const merged = baseList.map((ex) => ({
              ...ex,
              completed: completedSet.has(ex.id),
            }));
            setExercises(merged);
          }
        } else {
          setExercises(baseList);
        }
      }
      setLoading(false);
    };
    fetchExercises();
  }, [user?.id]);

  const handleRetry = () => {
    // Force refetch by toggling state: simplest is to call the effect body function again
    // We cannot call fetchExercises here (scoped), so reload the page section
    // eslint-disable-next-line no-restricted-globals
    location.reload();
  };


  const filteredExercises = exercises.filter(exercise => {
    const matchesCategory = selectedCategory === 'all' || exercise.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'all' || exercise.difficulty === selectedDifficulty;
    const matchesSearch = exercise.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exercise.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exercise.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesDifficulty && matchesSearch;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-700';
      case 'medium': return 'bg-blue-100 text-blue-700';
      case 'hard': return 'bg-orange-100 text-orange-700';
      case 'expert': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'Facile';
      case 'medium': return 'Moyen';
      case 'hard': return 'Difficile';
      case 'expert': return 'Expert';
      default: return difficulty;
    }
  };

  const getCategoryIcon = (category: string) => {
    const categoryObj = categories.find(cat => cat.id === category);
    return categoryObj ? categoryObj.icon : Zap;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Exercices Pratiques</h1>
          <p className="text-gray-600">Mettez en pratique vos connaissances avec nos simulateurs et projets</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">24</div>
            <div className="text-sm text-gray-600">Exercices disponibles</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-600">2</div>
            <div className="text-sm text-gray-600">Terminés</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">350</div>
            <div className="text-sm text-gray-600">XP gagné</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">#47</div>
            <div className="text-sm text-gray-600">Classement</div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-6">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Rechercher un exercice..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Difficulty Filter */}
            <div>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {difficulties.map(difficulty => (
                  <option key={difficulty.id} value={difficulty.id}>
                    {difficulty.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Errors / Loading */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
            Erreur lors du chargement des exercices: {error}
          </div>
        )}
        {loading && (
          <div className="text-gray-600 mb-6">Chargement des exercices...</div>
        )}

        {/* Exercise Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExercises.map((exercise) => {
            const IconComponent = getCategoryIcon(exercise.category);
            return (
              <div key={exercise.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img
                    src={exercise.image}
                    alt={exercise.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4 flex space-x-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(exercise.difficulty)}`}>
                      {getDifficultyLabel(exercise.difficulty)}
                    </span>
                    {exercise.completed && (
                      <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                        Terminé
                      </span>
                    )}
                  </div>
                  <div className="absolute top-4 right-4 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                    +{exercise.xp} XP
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{exercise.title}</h3>
                    <IconComponent className="h-5 w-5 text-gray-400" />
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{exercise.description}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      <span>{exercise.estimatedTime}</span>
                    </div>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 mr-1" />
                      <span>{exercise.stars}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center">
                      <Trophy className="h-4 w-4 mr-1" />
                      <span>{exercise.attempts} tentatives</span>
                    </div>
                    <div>
                      <span className="font-medium">{exercise.successRate}%</span> de réussite
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {exercise.tags.map((tag, index) => (
                      <span key={index} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div>
                    <Link
                      to={`/exercises/${exercise.slug ?? exercise.id}`}
                      className={`block w-full text-center py-3 rounded-lg font-medium transition-colors ${
                        exercise.completed
                          ? 'bg-green-100 text-green-700 hover:bg-green-200'
                          : 'bg-blue-600 text-white hover:bg-blue-700'
                      }`}
                    >
                      {exercise.completed ? 'Refaire' : 'Commencer'}
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredExercises.length === 0 && !loading && (
          <div className="text-center py-12">
            <Zap className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun exercice trouvé</h3>
            <p className="text-gray-500 mb-4">Essayez de modifier vos critères de recherche.
              {(!error && exercises.length === 0) && (
                <>
                  <br />Aucune donnée renvoyée par Supabase.
                  <br />Vérifiez que la table <code>public.exercises</code> contient des lignes et que la RLS permet la lecture publique.
                </>
              )}
            </p>
            <button onClick={handleRetry} className="inline-flex items-center px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">
              Réessayer
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Exercises;