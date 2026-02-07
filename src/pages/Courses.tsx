import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, Users, Star, Filter, Search } from 'lucide-react';

const Courses: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'Tous les cours' },
    { id: 'electronics', name: 'Électronique' },
    { id: 'programming', name: 'Programmation' },
    { id: 'mechanics', name: 'Mécanique' },
    { id: 'ai', name: 'Intelligence Artificielle' }
  ];

  const levels = [
    { id: 'all', name: 'Tous niveaux' },
    { id: 'beginner', name: 'Débutant' },
    { id: 'intermediate', name: 'Intermédiaire' },
    { id: 'advanced', name: 'Avancé' },
    { id: 'expert', name: 'Expert' }
  ];

  const courses = [
    {
      id: 1,
      title: 'Introduction aux Microcontrôleurs',
      description: 'Découvrez les bases des microcontrôleurs Arduino et leur programmation pour la robotique.',
      category: 'electronics',
      level: 'beginner',
      duration: '8h 30min',
      students: 1247,
      rating: 4.8,
      image: 'https://images.pexels.com/photos/159298/gear-engine-mechanical-machine-159298.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      instructor: 'Dr. Marie Dubois',
      progress: 0,
      price: 'Gratuit'
    },
    {
      id: 2,
      title: 'Programmation Python pour Robots',
      description: 'Maîtrisez Python et ses bibliothèques pour contrôler des robots autonomes.',
      category: 'programming',
      level: 'intermediate',
      duration: '12h 15min',
      students: 892,
      rating: 4.9,
      image: 'https://images.pexels.com/photos/1181359/pexels-photo-1181359.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      instructor: 'Prof. Jean Martin',
      progress: 60,
      price: '49€'
    },
    {
      id: 3,
      title: 'Mécanique des Systèmes Robotiques',
      description: 'Comprenez les principes mécaniques qui régissent le mouvement des robots.',
      category: 'mechanics',
      level: 'advanced',
      duration: '15h 45min',
      students: 634,
      rating: 4.7,
      image: 'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      instructor: 'Dr. Pierre Leroy',
      progress: 30,
      price: '79€'
    },
    {
      id: 4,
      title: 'Vision par Ordinateur pour Robots',
      description: 'Implémentez des systèmes de vision pour permettre aux robots de voir et comprendre leur environnement.',
      category: 'ai',
      level: 'expert',
      duration: '20h 30min',
      students: 412,
      rating: 4.9,
      image: 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      instructor: 'Dr. Sophie Chen',
      progress: 0,
      price: '129€'
    },
    {
      id: 5,
      title: 'Capteurs et Actuateurs',
      description: 'Explorez les différents capteurs et actuateurs utilisés en robotique moderne.',
      category: 'electronics',
      level: 'intermediate',
      duration: '10h 20min',
      students: 758,
      rating: 4.6,
      image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      instructor: 'Ing. Luc Bernard',
      progress: 0,
      price: '59€'
    },
    {
      id: 6,
      title: 'Intelligence Artificielle Appliquée',
      description: 'Découvrez comment intégrer l\'IA dans vos projets robotiques pour des comportements intelligents.',
      category: 'ai',
      level: 'advanced',
      duration: '18h 15min',
      students: 345,
      rating: 4.8,
      image: 'https://images.pexels.com/photos/3861943/pexels-photo-3861943.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      instructor: 'Dr. Emma Wilson',
      progress: 0,
      price: '99€'
    }
  ];

  const filteredCourses = courses.filter(course => {
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel;
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesLevel && matchesSearch;
  });

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner': return 'bg-green-100 text-green-700';
      case 'intermediate': return 'bg-blue-100 text-blue-700';
      case 'advanced': return 'bg-orange-100 text-orange-700';
      case 'expert': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getLevelLabel = (level: string) => {
    switch (level) {
      case 'beginner': return 'Débutant';
      case 'intermediate': return 'Intermédiaire';
      case 'advanced': return 'Avancé';
      case 'expert': return 'Expert';
      default: return level;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Cours de Robotique</h1>
          <p className="text-gray-600">Découvrez nos cours interactifs pour maîtriser la robotique</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-6">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Rechercher un cours..."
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

            {/* Level Filter */}
            <div>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {levels.map(level => (
                  <option key={level.id} value={level.id}>
                    {level.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <div key={course.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getLevelColor(course.level)}`}>
                    {getLevelLabel(course.level)}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm font-medium">
                    {course.price}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.description}</p>
                
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <BookOpen className="h-4 w-4 mr-1" />
                  <span className="mr-4">{course.instructor}</span>
                  <Clock className="h-4 w-4 mr-1" />
                  <span>{course.duration}</span>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 mr-1" />
                    <span className="text-sm font-medium">{course.rating}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Users className="h-4 w-4 mr-1" />
                    <span>{course.students}</span>
                  </div>
                </div>

                {course.progress > 0 && (
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-600">Progression</span>
                      <span className="text-sm text-gray-500">{course.progress}%</span>
                    </div>
                    <div className="bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                <Link
                  to={`/courses/${course.id}`}
                  className={`block w-full text-center py-3 rounded-lg font-medium transition-colors ${
                    course.progress > 0
                      ? 'bg-green-100 text-green-700 hover:bg-green-200'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {course.progress > 0 ? 'Continuer' : 'Commencer'}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun cours trouvé</h3>
            <p className="text-gray-500">Essayez de modifier vos critères de recherche</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Courses;