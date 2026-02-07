import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Zap, Trophy, Users, Clock, Star, TrendingUp, Target } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Accès non autorisé</h1>
          <p className="text-gray-600">Veuillez vous connecter pour accéder au tableau de bord.</p>
        </div>
      </div>
    );
  }

  const recentCourses = [
    {
      id: 1,
      title: 'Introduction aux Microcontrôleurs',
      progress: 75,
      timeLeft: '2h 30min',
      category: 'Électronique',
      image: 'https://images.pexels.com/photos/159298/gear-engine-mechanical-machine-159298.jpeg?auto=compress&cs=tinysrgb&w=200&h=150&fit=crop'
    },
    {
      id: 2,
      title: 'Programmation Python pour Robots',
      progress: 60,
      timeLeft: '4h 15min',
      category: 'Programmation',
      image: 'https://images.pexels.com/photos/1181359/pexels-photo-1181359.jpeg?auto=compress&cs=tinysrgb&w=200&h=150&fit=crop'
    },
    {
      id: 3,
      title: 'Mécanique des Systèmes Robotiques',
      progress: 30,
      timeLeft: '8h 45min',
      category: 'Mécanique',
      image: 'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=200&h=150&fit=crop'
    }
  ];

  const upcomingExercises = [
    { id: 1, title: 'Simulation de Robot Mobile', deadline: '2 jours', difficulty: 'Intermédiaire' },
    { id: 2, title: 'Contrôle PID', deadline: '5 jours', difficulty: 'Avancé' },
    { id: 3, title: 'Vision par Ordinateur', deadline: '1 semaine', difficulty: 'Expert' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Bonjour, {user.full_name} !
          </h1>
          <p className="text-gray-600">Continuez votre progression en robotique</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Niveau</p>
                <p className="text-3xl font-bold text-blue-600">{user.level}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <TrendingUp className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <div className="mt-4">
              <div className="bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full" 
                  style={{ width: `${(user.xp % 500) / 5}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">{user.xp} XP</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Cours Terminés</p>
                <p className="text-3xl font-bold text-green-600">{user.completedCourses}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <BookOpen className="h-6 w-6 text-green-600" />
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-2">+2 ce mois</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Badges</p>
                <p className="text-3xl font-bold text-purple-600">{user.badges.length}</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-full">
                <Trophy className="h-6 w-6 text-purple-600" />
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-2">Dernier: Python Master</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Classement</p>
                <p className="text-3xl font-bold text-orange-600">#47</p>
              </div>
              <div className="bg-orange-100 p-3 rounded-full">
                <Target className="h-6 w-6 text-orange-600" />
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-2">Top 5% mondial</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Courses */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Cours en Cours</h2>
                <Link to="/courses" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                  Voir tous
                </Link>
              </div>
              <div className="space-y-4">
                {recentCourses.map((course) => (
                  <div key={course.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 truncate">{course.title}</h3>
                      <p className="text-sm text-gray-500">{course.category}</p>
                      <div className="flex items-center space-x-4 mt-2">
                        <div className="flex-1">
                          <div className="bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${course.progress}%` }}
                            ></div>
                          </div>
                        </div>
                        <span className="text-xs text-gray-500">{course.progress}%</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center text-gray-500 text-sm">
                        <Clock className="h-4 w-4 mr-1" />
                        {course.timeLeft}
                      </div>
                      <Link
                        to={`/courses/${course.id}`}
                        className="mt-2 inline-block bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700 transition-colors"
                      >
                        Continuer
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Exercises */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">Exercices à Venir</h2>
                <Zap className="h-5 w-5 text-yellow-500" />
              </div>
              <div className="space-y-3">
                {upcomingExercises.map((exercise) => (
                  <div key={exercise.id} className="border-l-4 border-orange-400 pl-4">
                    <h3 className="font-medium text-gray-900">{exercise.title}</h3>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-sm text-gray-500">Dans {exercise.deadline}</span>
                      <span className={`text-xs px-2 py-1 rounded ${
                        exercise.difficulty === 'Expert' ? 'bg-red-100 text-red-700' :
                        exercise.difficulty === 'Avancé' ? 'bg-orange-100 text-orange-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {exercise.difficulty}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                to="/exercises"
                className="block w-full text-center mt-4 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Voir tous les exercices
              </Link>
            </div>

            {/* Badges */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">Derniers Badges</h2>
                <Star className="h-5 w-5 text-yellow-500" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                {user.badges.slice(0, 4).map((badge, index) => (
                  <div key={index} className="bg-gradient-to-r from-blue-50 to-purple-50 p-3 rounded-lg text-center">
                    <Trophy className="h-6 w-6 text-purple-600 mx-auto mb-1" />
                    <p className="text-xs font-medium text-gray-700">{badge}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Community Activity */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">Activité Communauté</h2>
                <Users className="h-5 w-5 text-green-500" />
              </div>
              <div className="space-y-3 text-sm text-gray-600">
                <p>• 3 nouveaux messages dans #general</p>
                <p>• Nouveau défi: "Robot Autonome"</p>
                <p>• 12 projets partagés cette semaine</p>
              </div>
              <Link
                to="/community"
                className="block w-full text-center mt-4 bg-green-100 text-green-700 py-2 rounded-lg hover:bg-green-200 transition-colors"
              >
                Rejoindre la discussion
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;