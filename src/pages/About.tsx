import React from 'react';
import { Award, BookOpen, Cpu, Heart, Lightbulb, Rocket, Shield } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-purple-800 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight">
                À propos de
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-400"> Tekbot Academy</span>
              </h1>
              <p className="text-blue-100 text-lg">
                Nous démocratisons l'apprentissage de la robotique grâce à une pédagogie active,
                des simulateurs modernes et une communauté bienveillante.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 shadow-2xl">
              <img
                src="https://images.pexels.com/photos/3861943/pexels-photo-3861943.jpeg?auto=compress&cs=tinysrgb&w=900"
                alt="Robotique"
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-8 rounded-2xl hover:bg-white hover:shadow-xl transition-all">
              <div className="bg-orange-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                <Rocket className="h-7 w-7 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Notre mission</h3>
              <p className="text-gray-600 leading-relaxed">
                Offrir une plateforme accessible pour apprendre, pratiquer et innover en robotique.
                De l'électronique à l'IA, nous guidons chaque étape avec des cours interactifs
                et des exercices réalistes.
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-2xl hover:bg-white hover:shadow-xl transition-all">
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                <Lightbulb className="h-7 w-7 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Notre vision</h3>
              <p className="text-gray-600 leading-relaxed">
                Construire la plus grande communauté de créateurs de robots francophone,
                où la passion et le partage permettent à chacun de réaliser ses projets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900">Nos valeurs</h2>
            <p className="text-gray-600 mt-2">Ce qui guide notre travail au quotidien</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[{
              icon: BookOpen, title: 'Pédagogie active', desc: 'Apprendre en faisant avec des projets concrets.'
            }, {
              icon: Cpu, title: 'Innovation', desc: 'Toujours à jour des outils et simulateurs modernes.'
            }, {
              icon: Heart, title: 'Bienveillance', desc: 'Un environnement encourageant pour progresser.'
            }, {
              icon: Shield, title: 'Qualité', desc: 'Contenus soignés, structurés et vérifiés.'
            }].map((v, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                  <v.icon className="h-6 w-6 text-blue-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">{v.title}</h4>
                <p className="text-gray-600 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Notre parcours</h2>
            <p className="text-gray-600 mt-2">Les étapes clés de Tekbot Academy</p>
          </div>
          <div className="relative border-l-2 border-gray-200 pl-6 space-y-10">
            {[{
              year: '2022', title: 'Lancement', text: 'Mise en ligne de la première version et premiers étudiants.'
            }, {
              year: '2023', title: 'Simulateurs', text: 'Intégration d’exercices Webots et projets avancés.'
            }, {
              year: '2024', title: 'Communauté', text: 'Ouverture des salons thématiques et des compétitions.'
            }].map((t, idx) => (
              <div key={idx} className="relative">
                <span className="absolute -left-[33px] top-1 w-6 h-6 rounded-full bg-gradient-to-r from-blue-600 to-purple-600"></span>
                <div className="bg-gray-50 rounded-xl p-6 hover:bg-white hover:shadow transition">
                  <div className="text-sm text-blue-600 font-semibold">{t.year}</div>
                  <h3 className="text-lg font-bold text-gray-900">{t.title}</h3>
                  <p className="text-gray-600 mt-1">{t.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Équipe */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900">L'équipe</h2>
            <p className="text-gray-600 mt-2">Des passionnés de robotique et d'éducation</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[{
              name: 'Alex Roboticien', role: 'Fondateur • Ingénieur Robotique',
              avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300'
            }, {
              name: 'Dr. Marie Dubois', role: 'Pédagogie & Contenus',
              avatar: 'https://images.pexels.com/photos/1239288/pexels-photo-1239288.jpeg?auto=compress&cs=tinysrgb&w=300'
            }, {
              name: 'Jean Martin', role: 'Simulations & IA',
              avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=300'
            }].map((m, i) => (
              <div key={i} className="bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-md transition">
                <img src={m.avatar} alt={m.name} className="w-24 h-24 rounded-full object-cover mx-auto mb-4" />
                <h4 className="font-semibold text-gray-900">{m.name}</h4>
                <p className="text-gray-600 text-sm">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[{n: '10,000+', l: 'Étudiants'}, {n: '50+', l: 'Cours'}, {n: '1,000+', l: 'Exercices'}, {n: '95%', l: 'Satisfaction'}].map((s, i) => (
              <div key={i}>
                <div className="text-4xl font-extrabold">{s.n}</div>
                <div className="text-blue-100">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Award className="w-10 h-10 mx-auto text-yellow-400 mb-3" />
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Rejoignez l'aventure Tekbot</h2>
          <p className="text-gray-300 mb-8">Progressez chaque semaine, gagnez des badges et partagez vos projets avec la communauté.</p>
          <a href="/courses" className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg font-semibold hover:from-orange-600 hover:to-pink-600 transition-all">
            Découvrir les cours
          </a>
        </div>
      </section>
    </div>
  );
};

export default About;
