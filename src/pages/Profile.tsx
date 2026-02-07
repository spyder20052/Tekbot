import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, MapPin, Mail, Trophy, BookOpen, Zap, Users, Settings, Edit, Upload } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabaseClient';

const Profile: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [profile, setProfile] = useState<{
    level: number;
    xp: number;
    completed_courses: number;
    badges: string[];
    avatar_url: string | null;
    first_name?: string | null;
    last_name?: string | null;
    full_name?: string | null;
    year?: 'Tek1' | 'Tek2' | 'Tek3' | null;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Accès non autorisé</h1>
          <p className="text-gray-600">Veuillez vous connecter pour accéder à votre profil.</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', name: 'Vue d\'ensemble', icon: BookOpen },
    { id: 'achievements', name: 'Succès', icon: Trophy },
    { id: 'activity', name: 'Activité', icon: Zap },
    { id: 'settings', name: 'Paramètres', icon: Settings }
  ];

  const stats = [
    { label: 'Cours terminés', value: profile?.completed_courses ?? 0, icon: BookOpen, color: 'text-blue-600' },
    { label: 'Exercices réussis', value: 0, icon: Zap, color: 'text-green-600' },
    { label: 'Badges obtenus', value: (profile?.badges?.length ?? 0), icon: Trophy, color: 'text-yellow-600' },
    { label: 'Projets partagés', value: 0, icon: Users, color: 'text-purple-600' }
  ];

  // Compute display name and avatar fallback
  const displayName = useMemo(() => {
    if (!user) return '';
    return (
      profile?.full_name ||
      `${profile?.first_name ?? user.first_name ?? ''} ${profile?.last_name ?? user.last_name ?? ''}`.trim() ||
      user.email ||
      'Utilisateur'
    );
  }, [user, profile]);

  const avatarUrl = useMemo(() => {
    if (!user) return '';
    const url = profile?.avatar_url || user.avatar_url;
    return url || `https://api.dicebear.com/8.x/thumbs/svg?seed=${user.id}`;
  }, [user, profile]);

  // Load profile row from DB
  useEffect(() => {
    const loadProfile = async () => {
      if (!user) return;
      const { data, error } = await supabase
        .from('profiles')
        .select('level, xp, completed_courses, badges, avatar_url, first_name, last_name, full_name, year')
        .eq('id', user.id)
        .single();
      if (!error && data) setProfile(data as any);
      else setProfile({
        level: user.level ?? 1,
        xp: user.xp ?? 0,
        completed_courses: 0,
        badges: user.badges ?? [],
        avatar_url: user.avatar_url ?? null,
        first_name: user.first_name ?? null,
        last_name: user.last_name ?? null,
        full_name: user.full_name ?? null,
        year: user.year ?? null,
      });
    };
    loadProfile();
  }, [user]);

  const handlePickAvatar = () => fileInputRef.current?.click();

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;
    const ext = file.name.split('.').pop();
    const path = `${user.id}/avatar_${Date.now()}.${ext}`;
    const { error: uploadError } = await supabase.storage.from('avatars').upload(path, file, {
      cacheControl: '3600',
      upsert: true,
      contentType: file.type,
    });
    if (uploadError) return;

    const { data: pub } = supabase.storage.from('avatars').getPublicUrl(path);
    const publicUrl = pub?.publicUrl;
    if (!publicUrl) return;

    await supabase.from('profiles').update({ avatar_url: publicUrl }).eq('id', user.id);
    setProfile((prev) => (prev ? { ...prev, avatar_url: publicUrl } : prev));
    // Update global profile state so Header/avatar refresh instantly
    await updateProfile({ avatar_url: publicUrl });
  };

  const recentActivity = [
    {
      type: 'course',
      title: 'Cours "Python pour Robots" terminé',
      date: '2025-01-15',
      xp: 200
    },
    {
      type: 'exercise',
      title: 'Exercice "Robot Mobile" réussi',
      date: '2025-01-14',
      xp: 100
    },
    {
      type: 'badge',
      title: 'Badge "Python Master" obtenu',
      date: '2025-01-13',
      xp: 50
    },
    {
      type: 'project',
      title: 'Projet "Bras Robotique" partagé',
      date: '2025-01-12',
      xp: 150
    }
  ];

  const achievements = [
    {
      name: 'First Steps',
      description: 'Terminez votre premier cours',
      icon: '🚀',
      earned: true,
      date: '2025-01-10'
    },
    {
      name: 'Python Master',
      description: 'Maîtrisez 50 exercices Python',
      icon: '🐍',
      earned: true,
      date: '2025-01-13'
    },
    {
      name: 'Circuit Builder',
      description: 'Créez 10 circuits électroniques',
      icon: '⚡',
      earned: true,
      date: '2025-01-11'
    },
    {
      name: 'Team Player',
      description: 'Participez à 5 projets collaboratifs',
      icon: '🤝',
      earned: true,
      date: '2025-01-09'
    },
    {
      name: 'Speed Runner',
      description: 'Terminez un cours en moins de 2 heures',
      icon: '⚡',
      earned: false,
      progress: 75
    },
    {
      name: 'Mentor',
      description: 'Aidez 100 autres étudiants',
      icon: '🎓',
      earned: false,
      progress: 23
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-8">
          <div className="h-32 bg-gradient-to-r from-blue-600 to-purple-600"></div>
          <div className="px-6 pb-6">
            <div className="flex items-end space-x-6 -mt-16">
              <div className="relative">
                <img
                  src={avatarUrl}
                  alt={displayName}
                  className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover bg-white"
                  onError={(e) => {
                    if (!user) return;
                    const fallback = `https://api.dicebear.com/8.x/thumbs/svg?seed=${user.id}`;
                    if (e.currentTarget.src !== fallback) {
                      e.currentTarget.src = fallback;
                    }
                  }}
                />
                <button
                  onClick={handlePickAvatar}
                  className="absolute bottom-1 right-1 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-full p-2 shadow hover:bg-white"
                  title="Changer l'avatar"
                >
                  <Upload className="h-4 w-4 text-gray-700" />
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleAvatarChange}
                />
              </div>
              <div className="flex-1 pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900">{displayName}</h1>
                    <p className="text-gray-600 flex items-center mt-1">
                      <Mail className="h-4 w-4 mr-2" />
                      {user.email}
                    </p>
                    <p className="text-gray-500 flex items-center mt-1">
                      <Calendar className="h-4 w-4 mr-2" />
                      Membre depuis janvier 2025
                    </p>
                    <p className="text-gray-500 flex items-center mt-1">
                      <MapPin className="h-4 w-4 mr-2" />
                      Paris, France
                    </p>
                  </div>
                  <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                    <Edit className="h-4 w-4" />
                    <span>Modifier le profil</span>
                  </button>
                </div>
                
                <div className="mt-6 grid grid-cols-4 gap-6">
                  {stats.map((stat, index) => {
                    const IconComponent = stat.icon;
                    return (
                      <div key={index} className="text-center">
                        <div className={`${stat.color} mb-2`}>
                          <IconComponent className="h-6 w-6 mx-auto" />
                        </div>
                        <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                        <div className="text-sm text-gray-600">{stat.label}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Level Progress */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Progression</h2>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600">Niveau {profile?.level ?? 1}</div>
              <div className="text-sm text-gray-500">{profile?.xp ?? 0} XP</div>
            </div>
          </div>
          <div className="mb-2">
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Niveau {profile?.level ?? 1}</span>
              <span>Niveau {(profile?.level ?? 1) + 1}</span>
            </div>
            <div className="bg-gray-200 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-blue-600 to-purple-600 h-3 rounded-full transition-all"
                style={{ width: `${((profile?.xp ?? 0) % 500) / 5}%` }}
              ></div>
            </div>
            <div className="text-center text-sm text-gray-500 mt-1">
              {500 - ((profile?.xp ?? 0) % 500)} XP jusqu'au niveau suivant
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-t-xl shadow-sm border-b">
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
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recent Activity */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Activité Récente</h3>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                      <div className={`p-2 rounded-full ${
                        activity.type === 'course' ? 'bg-blue-100' :
                        activity.type === 'exercise' ? 'bg-green-100' :
                        activity.type === 'badge' ? 'bg-yellow-100' :
                        'bg-purple-100'
                      }`}>
                        {activity.type === 'course' && <BookOpen className="h-4 w-4 text-blue-600" />}
                        {activity.type === 'exercise' && <Zap className="h-4 w-4 text-green-600" />}
                        {activity.type === 'badge' && <Trophy className="h-4 w-4 text-yellow-600" />}
                        {activity.type === 'project' && <Users className="h-4 w-4 text-purple-600" />}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{activity.title}</p>
                        <p className="text-sm text-gray-500">{activity.date}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-medium text-blue-600">+{activity.xp} XP</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Badges */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Badges Récents</h3>
                <div className="grid grid-cols-2 gap-4">
                  {(profile?.badges ?? []).map((badge, index) => (
                    <div key={index} className="bg-gradient-to-br from-blue-50 to-purple-50 p-4 rounded-lg text-center">
                      <Trophy className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                      <p className="font-medium text-gray-900">{badge}</p>
                      <p className="text-sm text-gray-500">Obtenu</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'achievements' && (
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-6">Tous les Succès</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className={`p-6 rounded-xl border-2 transition-all ${
                      achievement.earned
                        ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200'
                        : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className="text-center">
                      <div className={`text-4xl mb-3 ${achievement.earned ? '' : 'grayscale opacity-50'}`}>
                        {achievement.icon}
                      </div>
                      <h4 className={`font-bold mb-2 ${
                        achievement.earned ? 'text-gray-900' : 'text-gray-500'
                      }`}>
                        {achievement.name}
                      </h4>
                      <p className={`text-sm mb-4 ${
                        achievement.earned ? 'text-gray-600' : 'text-gray-400'
                      }`}>
                        {achievement.description}
                      </p>
                      
                      {achievement.earned ? (
                        <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                          Obtenu le {achievement.date}
                        </div>
                      ) : (
                        <div>
                          <div className="bg-gray-200 rounded-full h-2 mb-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full"
                              style={{ width: `${achievement.progress}%` }}
                            ></div>
                          </div>
                          <span className="text-xs text-gray-500">{achievement.progress}% complété</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'activity' && (
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-6">Historique d'Activité</h3>
              <div className="space-y-6">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="border-l-4 border-blue-400 pl-6 pb-6">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{activity.title}</h4>
                      <span className="text-sm text-gray-500">{activity.date}</span>
                    </div>
                    <p className="text-gray-600 mb-2">
                      Vous avez gagné <span className="font-medium text-blue-600">{activity.xp} XP</span>
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span>Type: {activity.type}</span>
                      <span>•</span>
                      <span>Récompense: {activity.xp} XP</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Informations Personnelles</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nom</label>
                    <input
                      type="text"
                      value={displayName}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      value={user.email ?? ''}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      readOnly
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Préférences</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">Notifications par email</p>
                      <p className="text-sm text-gray-500">Recevez des notifications pour les nouveaux cours</p>
                    </div>
                    <input type="checkbox" className="rounded" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">Profil public</p>
                      <p className="text-sm text-gray-500">Permettre aux autres de voir votre profil</p>
                    </div>
                    <input type="checkbox" className="rounded" defaultChecked />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Compte</h3>
                <div className="space-y-4">
                  <button className="w-full md:w-auto bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                    Sauvegarder les modifications
                  </button>
                  <button className="w-full md:w-auto ml-0 md:ml-4 border border-red-300 text-red-700 px-6 py-3 rounded-lg hover:bg-red-50 transition-colors">
                    Supprimer le compte
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;