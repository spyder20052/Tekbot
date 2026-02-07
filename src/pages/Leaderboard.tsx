import React, { useState } from 'react';
import { Trophy, Medal, Star, TrendingUp, Filter, Users } from 'lucide-react';

const Leaderboard: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('all-time');
  const [selectedCategory, setSelectedCategory] = useState('overall');

  const periods = [
    { id: 'week', name: 'Cette semaine' },
    { id: 'month', name: 'Ce mois' },
    { id: 'year', name: 'Cette année' },
    { id: 'all-time', name: 'Tous les temps' }
  ];

  const categories = [
    { id: 'overall', name: 'Général' },
    { id: 'courses', name: 'Cours' },
    { id: 'exercises', name: 'Exercices' },
    { id: 'projects', name: 'Projets' }
  ];

  const topUsers = [
    {
      rank: 1,
      name: 'Sarah Chen',
      avatar: 'https://images.pexels.com/photos/1239288/pexels-photo-1239288.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=face',
      xp: 15420,
      level: 28,
      completedCourses: 45,
      badges: 23,
      country: 'FR',
      streak: 87,
      change: 0
    },
    {
      rank: 2,
      name: 'Marcus Rodriguez',
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=face',
      xp: 14890,
      level: 27,
      completedCourses: 42,
      badges: 21,
      country: 'ES',
      streak: 73,
      change: 1
    },
    {
      rank: 3,
      name: 'Emma Wilson',
      avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=face',
      xp: 14320,
      level: 26,
      completedCourses: 39,
      badges: 19,
      country: 'UK',
      streak: 65,
      change: -1
    }
  ];

  const otherUsers = [
    {
      rank: 4,
      name: 'Liam Johnson',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=face',
      xp: 13850,
      level: 25,
      completedCourses: 36,
      badges: 18,
      country: 'CA',
      streak: 58,
      change: 2
    },
    {
      rank: 5,
      name: 'Zoe Martin',
      avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=face',
      xp: 13240,
      level: 24,
      completedCourses: 34,
      badges: 16,
      country: 'AU',
      streak: 45,
      change: -1
    },
    // Current user
    {
      rank: 47,
      name: 'Alex Roboticien',
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=face',
      xp: 2450,
      level: 12,
      completedCourses: 8,
      badges: 4,
      country: 'FR',
      streak: 12,
      change: 3,
      isCurrentUser: true
    }
  ];

  const allUsers = [...topUsers, ...otherUsers];

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="h-6 w-6 text-yellow-500" />;
    if (rank === 2) return <Medal className="h-6 w-6 text-gray-400" />;
    if (rank === 3) return <Medal className="h-6 w-6 text-orange-600" />;
    return <span className="text-lg font-bold text-gray-700">#{rank}</span>;
  };

  const getChangeIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="h-4 w-4 text-green-500" />;
    if (change < 0) return <TrendingUp className="h-4 w-4 text-red-500 transform rotate-180" />;
    return <span className="text-gray-400">-</span>;
  };

  const getChangeColor = (change: number) => {
    if (change > 0) return 'text-green-600';
    if (change < 0) return 'text-red-600';
    return 'text-gray-500';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Classement Global</h1>
          <p className="text-gray-600">Découvrez les meilleurs étudiants de Tekbot Academy</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-4">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {periods.map(period => (
                  <option key={period.id} value={period.id}>
                    {period.name}
                  </option>
                ))}
              </select>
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
            <div className="flex items-center text-sm text-gray-500">
              <Users className="h-4 w-4 mr-1" />
              <span>10,247 participants</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Leaderboard */}
          <div className="lg:col-span-3">
            {/* Top 3 Podium */}
            <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">Podium</h2>
              <div className="flex justify-center items-end space-x-8">
                {/* 2nd Place */}
                <div className="text-center">
                  <div className="relative mb-4">
                    <img
                      src={topUsers[1].avatar}
                      alt={topUsers[1].name}
                      className="w-20 h-20 rounded-full mx-auto border-4 border-gray-400"
                    />
                    <div className="absolute -top-2 -right-2 bg-gray-400 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                      2
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-900">{topUsers[1].name}</h3>
                  <p className="text-sm text-gray-500 mb-2">Niveau {topUsers[1].level}</p>
                  <div className="bg-gray-100 px-4 py-6 rounded-t-lg">
                    <p className="font-bold text-lg">{topUsers[1].xp.toLocaleString()} XP</p>
                  </div>
                </div>

                {/* 1st Place */}
                <div className="text-center">
                  <div className="relative mb-4">
                    <img
                      src={topUsers[0].avatar}
                      alt={topUsers[0].name}
                      className="w-24 h-24 rounded-full mx-auto border-4 border-yellow-400"
                    />
                    <div className="absolute -top-2 -right-2 bg-yellow-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                      1
                    </div>
                    <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                      <Trophy className="h-8 w-8 text-yellow-500" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-900">{topUsers[0].name}</h3>
                  <p className="text-sm text-gray-500 mb-2">Niveau {topUsers[0].level}</p>
                  <div className="bg-yellow-100 px-4 py-8 rounded-t-lg">
                    <p className="font-bold text-xl">{topUsers[0].xp.toLocaleString()} XP</p>
                  </div>
                </div>

                {/* 3rd Place */}
                <div className="text-center">
                  <div className="relative mb-4">
                    <img
                      src={topUsers[2].avatar}
                      alt={topUsers[2].name}
                      className="w-20 h-20 rounded-full mx-auto border-4 border-orange-600"
                    />
                    <div className="absolute -top-2 -right-2 bg-orange-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                      3
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-900">{topUsers[2].name}</h3>
                  <p className="text-sm text-gray-500 mb-2">Niveau {topUsers[2].level}</p>
                  <div className="bg-orange-100 px-4 py-6 rounded-t-lg">
                    <p className="font-bold text-lg">{topUsers[2].xp.toLocaleString()} XP</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full Rankings */}
            <div className="bg-white rounded-xl shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-900">Classement Complet</h2>
              </div>
              <div className="divide-y divide-gray-200">
                {allUsers.map((user) => (
                  <div
                    key={user.rank}
                    className={`p-6 hover:bg-gray-50 transition-colors ${
                      user.isCurrentUser ? 'bg-blue-50 border-l-4 border-blue-500' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center justify-center w-12">
                          {getRankIcon(user.rank)}
                        </div>
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="w-12 h-12 rounded-full"
                        />
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className={`font-semibold ${
                              user.isCurrentUser ? 'text-blue-900' : 'text-gray-900'
                            }`}>
                              {user.name}
                              {user.isCurrentUser && (
                                <span className="ml-2 text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                                  Vous
                                </span>
                              )}
                            </h3>
                          </div>
                          <p className="text-sm text-gray-500">
                            Niveau {user.level} • {user.country}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-8">
                        <div className="text-right">
                          <p className="font-bold text-lg text-gray-900">
                            {user.xp.toLocaleString()} XP
                          </p>
                          <div className="flex items-center space-x-1">
                            {getChangeIcon(user.change)}
                            <span className={`text-sm ${getChangeColor(user.change)}`}>
                              {Math.abs(user.change)}
                            </span>
                          </div>
                        </div>

                        <div className="hidden md:flex items-center space-x-6 text-sm text-gray-500">
                          <div className="text-center">
                            <p className="font-medium text-gray-900">{user.completedCourses}</p>
                            <p>Cours</p>
                          </div>
                          <div className="text-center">
                            <p className="font-medium text-gray-900">{user.badges}</p>
                            <p>Badges</p>
                          </div>
                          <div className="text-center">
                            <p className="font-medium text-gray-900">{user.streak}</p>
                            <p>Série</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Load More */}
                <div className="p-6 text-center border-t border-gray-200">
                  <button className="text-blue-600 hover:text-blue-800 font-medium">
                    Voir plus de résultats
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Your Position */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Votre Position</h3>
              <div className="text-center space-y-4">
                <div>
                  <div className="text-3xl font-bold text-blue-600">#47</div>
                  <p className="text-sm text-gray-500">sur 10,247</p>
                </div>
                <div className="bg-gray-100 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '95%' }}></div>
                </div>
                <p className="text-sm text-gray-600">
                  Top 5% mondial
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                  <div className="text-center">
                    <p className="text-lg font-bold text-gray-900">2,450</p>
                    <p className="text-sm text-gray-500">XP Total</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-gray-900">12</p>
                    <p className="text-sm text-gray-500">Niveau</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Top Achievements */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Succès du Mois</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Trophy className="h-8 w-8 text-yellow-500" />
                  <div>
                    <p className="font-medium text-gray-900">Python Master</p>
                    <p className="text-sm text-gray-500">100 exercices Python</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Star className="h-8 w-8 text-blue-500" />
                  <div>
                    <p className="font-medium text-gray-900">Speed Runner</p>
                    <p className="text-sm text-gray-500">Cours en moins de 2h</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Medal className="h-8 w-8 text-green-500" />
                  <div>
                    <p className="font-medium text-gray-900">Team Player</p>
                    <p className="text-sm text-gray-500">10 projets en équipe</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Weekly Challenge */}
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-6 text-white">
              <h3 className="text-lg font-bold mb-2">Défi de la Semaine</h3>
              <p className="text-sm mb-4 opacity-90">
                Terminez 3 exercices pour gagner 500 XP bonus !
              </p>
              <div className="bg-white bg-opacity-20 rounded-full h-2 mb-2">
                <div className="bg-white h-2 rounded-full" style={{ width: '33%' }}></div>
              </div>
              <p className="text-xs opacity-75">1/3 exercices terminés</p>
            </div>

            {/* Learning Streak */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Série d'Apprentissage</h3>
              <div className="text-center">
                <div className="text-4xl mb-2">🔥</div>
                <div className="text-2xl font-bold text-orange-600 mb-1">12 jours</div>
                <p className="text-sm text-gray-600">Continuez comme ça !</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;