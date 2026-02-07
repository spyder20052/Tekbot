import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, Code, Download, CheckCircle, Clock, Trophy, Star, Lightbulb, AlertCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabaseClient';

const ExerciseDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('description');
  const [code, setCode] = useState(`# Votre code Python ici
import math

class RobotController:
    def __init__(self):
        self.position = [0, 0]
        self.angle = 0
    
    def move_forward(self, distance):
        # Implémentez le mouvement du robot
        pass
    
    def turn(self, angle):
        # Implémentez la rotation du robot
        pass
    
    def avoid_obstacle(self, sensor_data):
        # Implémentez l'évitement d'obstacles
        pass

# Votre solution ici
robot = RobotController()
`);

  // Soumission / progression
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = async () => {
    if (!user) {
      navigate('/auth?mode=login');
      return;
    }
    // Nécessite l'exercice chargé pour récupérer l'id réel (numérique) côté DB
    if (!exercise) {
      setSubmitError('Exercice introuvable');
      return;
    }
    const exerciseId = exercise.id;
    if (exerciseId === undefined || exerciseId === null) {
      setSubmitError('Exercice introuvable');
      return;
    }
    try {
      setSubmitting(true);
      setSubmitError(null);
      // Vérifie la session Supabase afin que la requête porte bien le JWT (rôle authenticated)
      const { data: sessionData } = await supabase.auth.getSession();
      if (!sessionData.session) {
        navigate('/auth?mode=login');
        return;
      }
      const { error } = await supabase
        .from('exercise_progress')
        .upsert(
          {
            user_id: user.id,
            exercise_id: exerciseId,
            status: 'completed',
            completed_at: new Date().toISOString(),
          },
          { onConflict: 'user_id,exercise_id' }
        );
      if (error) throw error;
      setSubmitSuccess(true);
    } catch (e: any) {
      setSubmitError(e.message ?? 'Impossible de soumettre votre exercice');
    } finally {
      setSubmitting(false);
    }
  };

  type Exercise = {
    id: number;
    title: string;
    description: string;
    difficulty?: string;
    estimatedTime?: string;
    xp?: number;
    stars?: number;
    attempts?: number;
    successRate?: number;
    tags?: string[];
    image?: string;
    objectives?: string[];
    requirements?: string[];
    hints?: string[];
  };

  const [exercise, setExercise] = useState<Exercise | null>(null);
  const [loadingExercise, setLoadingExercise] = useState(true);
  const [exerciseError, setExerciseError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      const rawId = id ?? '';
      try {
        setLoadingExercise(true);
        setExerciseError(null);
        let fetched: any = null;
        let qError: any = null;

        // 1) Si param numérique -> chercher par id
        if (/^\d+$/.test(rawId)) {
          const { data, error } = await supabase
            .from('exercises')
            .select('*')
            .eq('id', Number(rawId))
            .single();
          fetched = data; qError = error;
        } else {
          // 2) Sinon, tenter par slug
          const { data, error } = await supabase
            .from('exercises')
            .select('*')
            .eq('slug', rawId)
            .single();
          fetched = data; qError = error;
          // 3) En fallback, tenter par id texte (au cas où id est string/uuid)
          if (qError) {
            const { data: dataById, error: errById } = await supabase
              .from('exercises')
              .select('*')
              .eq('id', rawId)
              .single();
            fetched = dataById; qError = errById;
          }
        }

        if (qError) throw qError;

        // Helpers
        const toArray = (v: any): string[] => {
          if (Array.isArray(v)) return v.filter((x) => typeof x === 'string');
          if (typeof v === 'string') {
            try { const parsed = JSON.parse(v); if (Array.isArray(parsed)) return parsed; } catch {}
            const sep = v.includes('\n') ? '\n' : (v.includes(',') ? ',' : '\n');
            return v.split(sep).map((s) => s.trim()).filter(Boolean);
          }
          return [];
        };
        const formatEta = (eta: any): string => {
          const m = Number(eta);
          if (!Number.isFinite(m) || m <= 0) return '—';
          if (m % 60 === 0) return `${m / 60}h`;
          if (m > 60) return `${Math.floor(m / 60)}h${m % 60}m`;
          return `${m}m`;
        };

        // Adapter les champs potentiellement différents en DB
        const mapped: Exercise = {
          id: fetched.id,
          title: fetched.title ?? 'Exercice',
          description: fetched.description ?? '',
          difficulty: fetched.difficulty ?? '—',
          estimatedTime: fetched.estimated_time ?? fetched.estimatedTime ?? formatEta(fetched.estimated_time_minutes),
          xp: fetched.reward_xp ?? fetched.xp ?? 0,
          stars: fetched.stars ?? 0,
          attempts: fetched.attempts ?? 0,
          successRate: fetched.success_rate ?? fetched.successRate ?? 0,
          tags: Array.isArray(fetched.tags) ? fetched.tags : [],
          image: fetched.cover_url ?? fetched.image_url ?? fetched.image ?? 'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop',
          objectives: toArray(
            fetched.objectives ?? fetched.objectifs ?? fetched.goals
          ),
          requirements: toArray(
            fetched.prerequisites ?? fetched.prerequis ?? fetched.requirements
          ),
          hints: toArray(fetched.hints),
        };
        setExercise(mapped);
      } catch (e: any) {
        setExerciseError(e.message ?? 'Impossible de charger cet exercice');
      } finally {
        setLoadingExercise(false);
      }
    };
    load();
  }, [id]);

  const tabs = [
    { id: 'description', name: 'Description', icon: AlertCircle },
    { id: 'code', name: 'Code', icon: Code },
    { id: 'simulation', name: 'Simulation', icon: Play },
    { id: 'hints', name: 'Indices', icon: Lightbulb }
  ];

  if (loadingExercise) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-gray-600">Chargement de l'exercice...</div>
        </div>
      </div>
    );
  }

  if (exerciseError || !exercise) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="rounded border border-red-200 bg-red-50 text-red-700 px-4 py-3">
            {exerciseError ?? "Exercice introuvable"}
          </div>
          <div className="mt-4">
            <Link to="/exercises" className="text-blue-600 hover:underline">Retour aux exercices</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center">
              <Link to="/exercises" className="flex items-center text-gray-600 hover:text-gray-900 mr-4">
                <ArrowLeft className="h-5 w-5 mr-1" />
                Retour aux exercices
              </Link>
              <h1 className="text-xl font-semibold text-gray-900">{exercise.title}</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className={`bg-green-600 text-white px-4 py-2 rounded-lg transition-colors ${submitting ? 'opacity-60 cursor-not-allowed' : 'hover:bg-green-700'}`}
              >
                {submitting ? 'Soumission...' : 'Soumettre'}
              </button>
              <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                Réinitialiser
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Tab Navigation */}
            <div className="bg-white rounded-t-xl border-b">
              <nav className="flex space-x-8 px-6">
                {tabs.map((tab) => {
                  const IconComponent = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center space-x-2 py-4 border-b-2 font-medium text-sm ${
                        activeTab === tab.id
                          ? 'border-blue-500 text-blue-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      <IconComponent className="h-4 w-4" />
                      <span>{tab.name}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Tab Content */}
            <div className="bg-white rounded-b-xl shadow-sm p-6">
              {submitSuccess && (
                <div className="mb-4 rounded border border-green-200 bg-green-50 text-green-700 px-4 py-2 text-sm">
                  Exercice marqué comme terminé ✔
                </div>
              )}
              {submitError && (
                <div className="mb-4 rounded border border-red-200 bg-red-50 text-red-700 px-4 py-2 text-sm">
                  {submitError}
                </div>
              )}
              {activeTab === 'description' && (
                <div className="space-y-6">
                  <div>
                    <img
                      src={exercise.image}
                      alt={exercise.title}
                      className="w-full h-64 object-cover rounded-lg mb-4"
                    />
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {exercise.description}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Objectifs</h3>
                    <ul className="space-y-2">
                      {(exercise.objectives ?? []).map((objective, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-600">{objective}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Prérequis</h3>
                    <ul className="space-y-2">
                      {(exercise.requirements ?? []).map((requirement, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <AlertCircle className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-600">{requirement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
                    <div className="flex">
                      <div className="ml-3">
                        <p className="text-sm text-blue-700">
                          <strong>Conseil:</strong> Lisez attentivement les objectifs et prérequis avant de commencer. 
                          N'hésitez pas à consulter les indices si vous êtes bloqué !
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'code' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-gray-900">Éditeur de Code</h3>
                    <div className="flex items-center space-x-2">
                      <button className="flex items-center px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50">
                        <Download className="h-4 w-4 mr-1" />
                        Télécharger
                      </button>
                      <button className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
                        Exécuter
                      </button>
                    </div>
                  </div>
                  <div className="border border-gray-300 rounded-lg">
                    <textarea
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      className="w-full h-96 p-4 font-mono text-sm border-none resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 rounded-lg"
                      placeholder="Écrivez votre code Python ici..."
                    />
                  </div>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                    <div className="mb-2">Console de sortie:</div>
                    <div className="text-gray-300">
                      Robot initialisé...<br/>
                      Capteurs activés...<br/>
                      En attente de votre code...
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'simulation' && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900">Simulateur Webots</h3>
                  <div className="bg-gray-900 rounded-lg aspect-video flex items-center justify-center">
                    <div className="text-center text-white">
                      <Play className="h-16 w-16 mx-auto mb-4 opacity-50" />
                      <p className="text-xl font-semibold mb-2">Simulation Robot</p>
                      <p className="text-gray-400">Cliquez sur Exécuter pour lancer la simulation</p>
                      <button className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                        Démarrer la simulation
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-semibold mb-2">Contrôles</h4>
                      <div className="space-y-2 text-sm text-gray-600">
                        <p>• Play/Pause: Espace</p>
                        <p>• Reset: R</p>
                        <p>• Vue caméra: C</p>
                      </div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-semibold mb-2">Capteurs</h4>
                      <div className="space-y-2 text-sm text-gray-600">
                        <p>• Ultrason avant: 0.5m</p>
                        <p>• Ultrason gauche: 1.2m</p>
                        <p>• Ultrason droite: 0.8m</p>
                      </div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-semibold mb-2">Statistiques</h4>
                      <div className="space-y-2 text-sm text-gray-600">
                        <p>• Distance parcourue: 0m</p>
                        <p>• Obstacles évités: 0</p>
                        <p>• Temps écoulé: 0s</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'hints' && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900">Indices et Conseils</h3>
                  <div className="space-y-4">
                    {(exercise.hints ?? []).map((hint, index) => (
                      <div key={index} className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                        <div className="flex">
                          <Lightbulb className="h-5 w-5 text-yellow-400 mt-0.5 mr-3 flex-shrink-0" />
                          <div>
                            <p className="text-sm text-yellow-700">
                              <strong>Indice {index + 1}:</strong> {hint}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-3">Ressources utiles</h4>
                    <div className="space-y-2">
                      <a href="#" className="block text-blue-600 hover:text-blue-800 text-sm">
                        📖 Documentation Python pour la robotique
                      </a>
                      <a href="#" className="block text-blue-600 hover:text-blue-800 text-sm">
                        🎥 Tutoriel vidéo: Navigation robotique
                      </a>
                      <a href="#" className="block text-blue-600 hover:text-blue-800 text-sm">
                        🔧 API des capteurs Webots
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Exercise Info */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Informations</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Difficulté</span>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                    {exercise.difficulty}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Temps estimé</span>
                  <div className="flex items-center text-gray-900">
                    <Clock className="h-4 w-4 mr-1" />
                    {exercise.estimatedTime}
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Récompense</span>
                  <div className="flex items-center text-blue-600">
                    <Trophy className="h-4 w-4 mr-1" />
                    {exercise.xp} XP
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Note</span>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 mr-1" />
                    <span className="font-medium">{exercise.stars}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Progress */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Progression</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-600">Avancement</span>
                    <span className="text-sm text-gray-500">15%</span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '15%' }}></div>
                  </div>
                </div>
                <div className="text-sm text-gray-600">
                  <p>• Description lue ✓</p>
                  <p>• Code commencé ✓</p>
                  <p>• Tests en cours...</p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Statistiques</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Tentatives</span>
                  <span className="font-medium">{exercise.attempts}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Taux de réussite</span>
                  <span className="font-medium">{exercise.successRate}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Votre meilleur</span>
                  <span className="font-medium text-green-600">-</span>
                </div>
              </div>
            </div>

            {/* Tags */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {(exercise.tags ?? []).map((tag, index) => (
                  <span key={index} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExerciseDetail;