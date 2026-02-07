import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Notebook as Robot, User, LogOut, Settings } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { user, profile, logout, isAuthenticated } = useAuth();
  const location = useLocation();

  const publicNav = [
    { name: 'Accueil', href: '/', current: location.pathname === '/' },
    { name: 'Cours', href: '/courses', current: location.pathname.startsWith('/courses') },
    { name: 'Exercices', href: '/exercises', current: location.pathname.startsWith('/exercises') },
    { name: 'Classement', href: '/leaderboard', current: location.pathname === '/leaderboard' },
    { name: 'À propos', href: '/about', current: location.pathname === '/about' },
    { name: 'Contact', href: '/contact', current: location.pathname === '/contact' },
  ];

  const privateNav = [
    { name: 'Tableau de bord', href: '/dashboard', current: location.pathname === '/dashboard' },
    { name: 'Cours', href: '/courses', current: location.pathname.startsWith('/courses') },
    { name: 'Exercices', href: '/exercises', current: location.pathname.startsWith('/exercises') },
    { name: 'Classement', href: '/leaderboard', current: location.pathname === '/leaderboard' },
    { name: 'Communauté', href: '/community', current: location.pathname === '/community' },
  ];

  const filteredNavigation = isAuthenticated ? privateNav : publicNav;

  const displayName = user
    ? (
        profile?.full_name ||
        `${profile?.first_name ?? user.first_name ?? ''} ${profile?.last_name ?? user.last_name ?? ''}`.trim() ||
        user.email ||
        'Profil'
      )
    : '';
  const avatarSrc = user
    ? (profile?.avatar_url || user.avatar_url || `https://api.dicebear.com/8.x/thumbs/svg?seed=${user.id}`)
    : '';

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
              <Robot className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">Tekbot Academy</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {filteredNavigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  item.current
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* User Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated && user ? (
              <div className="relative">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 focus:outline-none"
                >
                  <img
                    src={avatarSrc}
                    alt="Profile"
                    className="h-8 w-8 rounded-full object-cover bg-white"
                    onError={(e) => {
                      if (!user) return;
                      const fallback = `https://api.dicebear.com/8.x/thumbs/svg?seed=${user.id}`;
                      if (e.currentTarget.src !== fallback) {
                        e.currentTarget.src = fallback;
                      }
                    }}
                  />
                  <span className="text-sm font-medium">{displayName}</span>
                </button>
                
                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                    <Link
                      to="/profile"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setIsProfileOpen(false)}
                    >
                      <User className="h-4 w-4 mr-3" />
                      Profil
                    </Link>
                    <Link
                      to="/settings"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setIsProfileOpen(false)}
                    >
                      <Settings className="h-4 w-4 mr-3" />
                      Paramètres
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setIsProfileOpen(false);
                      }}
                      className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      <LogOut className="h-4 w-4 mr-3" />
                      Déconnexion
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/auth?mode=login" className="text-gray-700 hover:text-blue-600 text-sm font-medium">
                  Connexion
                </Link>
                <Link to="/auth?mode=register" className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">
                  S'inscrire
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-gray-700" />
            ) : (
              <Menu className="h-6 w-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="space-y-2">
              {filteredNavigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block px-3 py-2 rounded-md text-base font-medium ${
                    item.current
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              {!isAuthenticated && (
                <div className="pt-2 border-t border-gray-200">
                  <Link to="/auth?mode=login" className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600">
                    Connexion
                  </Link>
                  <Link to="/auth?mode=register" className="block w-full text-left px-3 py-2 text-base font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 mt-2">
                    S'inscrire
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;