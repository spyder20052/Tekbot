import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Play, CheckCircle, Lock, Clock, Users, Star, BookOpen } from 'lucide-react';

const CourseDetail: React.FC = () => {
  const { id } = useParams();
  const [activeLesson, setActiveLesson] = useState(1);

  // Mock course data
  const course = {
    id: 1,
    title: 'Introduction aux Microcontrôleurs',
    description: 'Découvrez les bases des microcontrôleurs Arduino et leur programmation pour la robotique. Ce cours vous guidera à travers les concepts fondamentaux, de la compréhension des composants électroniques aux projets pratiques.',
    instructor: 'Dr. Marie Dubois',
    duration: '8h 30min',
    students: 1247,
    rating: 4.8,
    level: 'Débutant',
    price: 'Gratuit',
    image: 'https://images.pexels.com/photos/159298/gear-engine-mechanical-machine-159298.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop',
    progress: 25,
    lessons: [
      { id: 1, title: 'Introduction à l\'électronique', duration: '15min', completed: true, locked: false },
      { id: 2, title: 'Les microcontrôleurs Arduino', duration: '20min', completed: true, locked: false },
      { id: 3, title: 'Premier programme "Hello World"', duration: '18min', completed: false, locked: false },
      { id: 4, title: 'Les entrées et sorties digitales', duration: '25min', completed: false, locked: false },
      { id: 5, title: 'Les capteurs analogiques', duration: '22min', completed: false, locked: true },
      { id: 6, title: 'Communication série', duration: '30min', completed: false, locked: true },
      { id: 7, title: 'Projet final: Robot éviteur d\'obstacles', duration: '45min', completed: false, locked: true }
    ]
  };

  const currentLesson = course.lessons.find(lesson => lesson.id === activeLesson);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center py-4">
            <Link to="/courses" className="flex items-center text-gray-600 hover:text-gray-900 mr-4">
              <ArrowLeft className="h-5 w-5 mr-1" />
              Retour aux cours
            </Link>
            <h1 className="text-xl font-semibold text-gray-900">{course.title}</h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Video Player */}
            <div className="bg-black rounded-xl overflow-hidden mb-6">
              <div className="aspect-video bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center">
                <button className="bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-6 transition-all">
                  <Play className="h-12 w-12 text-white ml-1" />
                </button>
              </div>
            </div>

            {/* Course Info */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{course.title}</h2>
                  <p className="text-gray-600">{course.description}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="flex items-center">
                  <BookOpen className="h-5 w-5 text-gray-500 mr-2" />
                  <span className="text-sm text-gray-600">{course.instructor}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-5 w-5 text-gray-500 mr-2" />
                  <span className="text-sm text-gray-600">{course.duration}</span>
                </div>
                <div className="flex items-center">
                  <Users className="h-5 w-5 text-gray-500 mr-2" />
                  <span className="text-sm text-gray-600">{course.students} étudiants</span>
                </div>
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-yellow-400 mr-1" />
                  <span className="text-sm font-medium">{course.rating}</span>
                </div>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                  {course.level}
                </span>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-600">Progression du cours</span>
                  <span className="text-sm text-gray-500">{course.progress}%</span>
                </div>
                <div className="bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all" 
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Current Lesson Content */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Leçon {activeLesson}: {currentLesson?.title}
              </h3>
              <div className="prose max-w-none">
                <p className="text-gray-600 mb-4">
                  Dans cette leçon, nous allons explorer les concepts fondamentaux de l'électronique 
                  nécessaires pour comprendre le fonctionnement des microcontrôleurs. Vous découvrirez 
                  les composants de base et leurs utilisations dans les projets robotiques.
                </p>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Objectifs de la leçon :</h4>
                <ul className="list-disc list-inside text-gray-600 space-y-1 mb-4">
                  <li>Comprendre les principes de base de l'électronique</li>
                  <li>Identifier les composants électroniques essentiels</li>
                  <li>Apprendre à lire un schéma électrique simple</li>
                  <li>Réaliser votre premier montage sur breadboard</li>
                </ul>
                <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
                  <div className="flex">
                    <div className="ml-3">
                      <p className="text-sm text-blue-700">
                        <strong>Conseil:</strong> N'hésitez pas à prendre des notes et à expérimenter 
                        avec les exemples fournis. La pratique est essentielle en électronique !
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Course Progress */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Contenu du cours</h3>
              <div className="space-y-2">
                {course.lessons.map((lesson, index) => (
                  <button
                    key={lesson.id}
                    onClick={() => !lesson.locked && setActiveLesson(lesson.id)}
                    className={`w-full text-left p-3 rounded-lg border transition-colors ${
                      activeLesson === lesson.id
                        ? 'border-blue-500 bg-blue-50'
                        : lesson.locked
                        ? 'border-gray-200 bg-gray-50 cursor-not-allowed'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                    disabled={lesson.locked}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        {lesson.completed ? (
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        ) : lesson.locked ? (
                          <Lock className="h-5 w-5 text-gray-400" />
                        ) : (
                          <div className="h-5 w-5 border-2 border-gray-300 rounded-full" />
                        )}
                        <div>
                          <p className={`font-medium ${
                            lesson.locked ? 'text-gray-400' : 'text-gray-900'
                          }`}>
                            {lesson.title}
                          </p>
                          <p className={`text-sm ${
                            lesson.locked ? 'text-gray-300' : 'text-gray-500'
                          }`}>
                            {lesson.duration}
                          </p>
                        </div>
                      </div>
                      <span className="text-sm text-gray-500">
                        {index + 1}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="space-y-3">
                <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                  Marquer comme terminé
                </button>
                <button className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                  Prendre des notes
                </button>
                <button className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                  Poser une question
                </button>
              </div>
            </div>

            {/* Course Stats */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Statistiques</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Leçons terminées</span>
                  <span className="font-medium">2/7</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Temps passé</span>
                  <span className="font-medium">35min</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Temps restant</span>
                  <span className="font-medium">7h 55min</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">XP gagné</span>
                  <span className="font-medium text-blue-600">150 XP</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;