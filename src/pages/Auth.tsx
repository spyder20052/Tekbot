import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Mail, Lock, Eye, EyeOff, ArrowRight, LogIn, UserPlus } from 'lucide-react';

const Auth: React.FC = () => {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation() as any;
  const from = location.state?.from?.pathname || '/dashboard';

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [searchParams, setSearchParams] = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [year, setYear] = useState<'Tek1' | 'Tek2' | 'Tek3' | ''>('');
  const [error, setError] = useState<string | null>(null);

  // Sync mode with URL query param (?mode=login|register)
  useEffect(() => {
    const m = searchParams.get('mode');
    if (m === 'login' || m === 'register') {
      setMode(m);
    }
  }, [searchParams]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (mode === 'register') {
      if (!firstName || !lastName || !year || !email || !password) {
        setError('Veuillez remplir tous les champs requis.');
        return;
      }
      const res = await register(email, password, { firstName, lastName, year });
      if (res.error) {
        setError(res.error);
        return;
      }
      // After sign up, Supabase may require email confirmation depending on project settings
      navigate('/auth?mode=login', { replace: true });
      return;
    }
    const res = await login(email, password);
    if (res.error) {
      setError(res.error);
      return;
    }
    navigate(from, { replace: true });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-purple-800 flex items-center py-12">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Left: Brand / value prop */}
          <div className="hidden lg:flex relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white p-10">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="relative z-10 self-center space-y-6">
              <h1 className="text-4xl font-extrabold leading-tight">
                Rejoignez la communauté
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-300 to-pink-300">Tekbot Academy</span>
              </h1>
              <p className="text-blue-100 text-lg">
                Accédez aux cours interactifs, exercices pratiques et à une communauté bienveillante.
              </p>
              <ul className="space-y-3 text-blue-100">
                <li className="flex items-center space-x-3"><span className="w-2 h-2 rounded-full bg-orange-300"></span><span>Suivi de progression et badges</span></li>
                <li className="flex items-center space-x-3"><span className="w-2 h-2 rounded-full bg-pink-300"></span><span>Projets concrets et simulateurs</span></li>
                <li className="flex items-center space-x-3"><span className="w-2 h-2 rounded-full bg-yellow-300"></span><span>Défis et classement</span></li>
              </ul>
            </div>
          </div>

          {/* Right: Auth card */}
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            {/* Tabs */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex space-x-2 bg-gray-100 p-1 rounded-lg">
                <button
                  onClick={() => { setMode('login'); setSearchParams({ mode: 'login' }); }}
                  className={`px-4 py-2 rounded-md text-sm font-semibold transition ${
                    mode === 'login' ? 'bg-white shadow text-gray-900' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <span className="inline-flex items-center"><LogIn className="w-4 h-4 mr-2" /> Connexion</span>
                </button>
                <button
                  onClick={() => { setMode('register'); setSearchParams({ mode: 'register' }); }}
                  className={`px-4 py-2 rounded-md text-sm font-semibold transition ${
                    mode === 'register' ? 'bg-white shadow text-gray-900' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <span className="inline-flex items-center"><UserPlus className="w-4 h-4 mr-2" /> Inscription</span>
                </button>
              </div>
              <button
                type="button"
                className="text-sm text-blue-600 hover:underline"
                onClick={() => {
                  const next = mode === 'login' ? 'register' : 'login';
                  setMode(next);
                  setSearchParams({ mode: next });
                }}
              >
                {mode === 'login' ? "Nouveau ? S'inscrire" : 'Déjà membre ? Se connecter'}
              </button>
            </div>

            <form onSubmit={onSubmit} className="space-y-5">
              {error && (
                <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                  {error}
                </div>
              )}

              {/* Register extra fields */}
              {mode === 'register' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Prénom</label>
                      <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Votre prénom"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
                      <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Votre nom"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Année</label>
                    <select
                      value={year}
                      onChange={(e) => setYear(e.target.value as 'Tek1' | 'Tek2' | 'Tek3' | '')}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Sélectionnez votre année</option>
                      <option value="Tek1">Tek1</option>
                      <option value="Tek2">Tek2</option>
                      <option value="Tek3">Tek3</option>
                    </select>
                  </div>
                </>
              )}
              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Votre mail epitech"
                  />
                </div>
                {mode === 'register' && (
                  <p className="mt-1 text-xs text-gray-500">Idéalement utilisez votre email Epitech (ex: prenom.nom@epitech.eu).</p>
                )}
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-sm font-medium text-gray-700">Mot de passe</label>
                  {mode === 'login' && (
                    <button type="button" className="text-xs text-blue-600 hover:underline">Mot de passe oublié ?</button>
                  )}
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg pl-10 pr-10 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder={mode === 'register' ? 'Choisissez un mot de passe' : 'Votre mot de passe'}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              {/* Terms (register) */}
              {mode === 'register' && (
                <div className="text-xs text-gray-600">
                  En créant un compte, vous acceptez nos <span className="text-blue-600 hover:underline">Conditions d'utilisation</span> et notre <span className="text-blue-600 hover:underline">Politique de confidentialité</span>.
                </div>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center bg-blue-600 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                {mode === 'login' ? 'Se connecter' : "Créer un compte"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
