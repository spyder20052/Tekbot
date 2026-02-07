import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Users, Award, BookOpen, Zap, Target, Lightbulb } from 'lucide-react';

const HomePage: React.FC = () => {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-purple-800 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Maîtrisez la
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-400">
                  {' '}Robotique
                </span>
              </h1>
              <p className="text-xl text-blue-100 leading-relaxed">
                Rejoignez Tekbot Academy et découvrez une approche révolutionnaire de l'apprentissage 
                de la robotique. Cours interactifs, exercices pratiques et défis stimulants vous attendent.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link
                  to="/courses"
                  className="inline-flex items-center px-8 py-4 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600 transition-all transform hover:scale-105 shadow-lg"
                >
                  Commencer maintenant
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <button className="inline-flex items-center px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-all">
                  <Play className="mr-2 h-5 w-5" />
                  Voir la démo
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <img
                  src="https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Robotique moderne"
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="bg-green-100 p-2 rounded-full">
                    <Users className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">+10,000</p>
                    <p className="text-xs text-gray-600">Étudiants actifs</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Pourquoi choisir Tekbot Academy ?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Une expérience d'apprentissage unique qui combine théorie et pratique 
              pour vous transformer en expert robotique.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: BookOpen,
                title: 'Cours Interactifs',
                description: 'Des modules progressifs couvrant électronique, mécanique et programmation robotique.',
                color: 'blue'
              },
              {
                icon: Zap,
                title: 'Exercices Pratiques',
                description: 'Simulateurs Webots et Gazebo pour des projets concrets en Python.',
                color: 'purple'
              },
              {
                icon: Award,
                title: 'Système de Badges',
                description: 'Gagnez des récompenses et suivez votre progression en temps réel.',
                color: 'orange'
              },
              {
                icon: Users,
                title: 'Communauté Active',
                description: 'Forum intégré et chat pour échanger avec d\'autres passionnés.',
                color: 'green'
              },
              {
                icon: Target,
                title: 'Compétitions',
                description: 'Participez à des défis et grimpez dans le classement mondial.',
                color: 'red'
              },
              {
                icon: Lightbulb,
                title: 'Projets Innovants',
                description: 'Développez vos propres robots et partagez vos créations.',
                color: 'indigo'
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-gray-50 p-8 rounded-xl hover:bg-white hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className={`bg-${feature.color}-100 w-14 h-14 rounded-lg flex items-center justify-center mb-6`}>
                  <feature.icon className={`h-7 w-7 text-${feature.color}-600`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '10,000+', label: 'Étudiants' },
              { number: '50+', label: 'Cours' },
              { number: '1,000+', label: 'Exercices' },
              { number: '95%', label: 'Satisfaction' }
            ].map((stat, index) => (
              <div key={index} className="space-y-2">
                <div className="text-4xl font-bold">{stat.number}</div>
                <div className="text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Prêt à révolutionner votre apprentissage ?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Rejoignez des milliers d'étudiants qui maîtrisent déjà la robotique 
            avec Tekbot Academy.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              to="/courses"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg font-semibold hover:from-orange-600 hover:to-pink-600 transition-all transform hover:scale-105"
            >
              Commencer gratuitement
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <button className="inline-flex items-center px-8 py-4 border-2 border-gray-400 text-gray-300 rounded-lg font-semibold hover:border-white hover:text-white transition-all">
              En savoir plus
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;