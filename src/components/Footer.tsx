import { Link } from 'react-router-dom';
import { Twitter, Instagram, Youtube, Facebook, ChevronDown } from 'lucide-react';
import { Button } from './ui/Button';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#23272A] pt-20 pb-10 overflow-hidden font-grotesk">
      <div className="max-w-[1200px] mx-auto px-6 relative z-10">

        {/* Top Section: Calls to Action & Socials */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          {/* Brand & Language - Column 1 */}
          <div className="md:col-span-1 space-y-6">
            <div className="flex items-center space-x-2 mb-6">
              <span className="font-black text-3xl text-[#5865F2] tracking-tighter uppercase">TEKBOT</span>
            </div>

            <div className="dropdown relative inline-block">
              <button className="flex items-center space-x-2 text-sm text-white bg-transparent hover:bg-white/5 py-2 px-3 rounded-sm transition-colors cursor-pointer">
                <img src="https://flagcdn.com/w20/fr.png" alt="Français" className="w-5 h-auto rounded-sm" />
                <span>Français</span>
                <ChevronDown size={14} className="ml-1" />
              </button>
            </div>

            <div className="flex space-x-4 mt-6">
              {[Twitter, Instagram, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="text-white hover:text-[#5865F2] transition-colors">
                  <Icon size={24} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="md:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h4 className="text-[#5865F2] text-sm mb-4 pt-1">Produit</h4>
              <ul className="space-y-2 text-white/90">
                <li><Link to="#" className="hover:underline">Télécharger</Link></li>
                <li><Link to="#" className="hover:underline">Nitro</Link></li>
                <li><Link to="#" className="hover:underline">Statut</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[#5865F2] text-sm mb-4 pt-1">Compagnie</h4>
              <ul className="space-y-2 text-white/90">
                <li><Link to="#" className="hover:underline">À propos</Link></li>
                <li><Link to="#" className="hover:underline">Emplois</Link></li>
                <li><Link to="#" className="hover:underline">Marque</Link></li>
                <li><Link to="#" className="hover:underline">Newsroom</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[#5865F2] text-sm mb-4 pt-1">Ressources</h4>
              <ul className="space-y-2 text-white/90">
                <li><Link to="#" className="hover:underline">Collège</Link></li>
                <li><Link to="#" className="hover:underline">Support</Link></li>
                <li><Link to="#" className="hover:underline">Sécurité</Link></li>
                <li><Link to="#" className="hover:underline">Blog</Link></li>
                <li><Link to="#" className="hover:underline">Feedback</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[#5865F2] text-sm mb-4 pt-1">Politiques</h4>
              <ul className="space-y-2 text-white/90">
                <li><Link to="#" className="hover:underline">Conditions</Link></li>
                <li><Link to="#" className="hover:underline">Confidentialité</Link></li>
                <li><Link to="#" className="hover:underline">Paramètres des cookies</Link></li>
                <li><Link to="#" className="hover:underline">Charte</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Separator / Bottom Logo Area */}
        <div className="border-t border-[#5865F2] pt-8 flex flex-col md:flex-row justify-between items-center">
          <Link to="/register">
            <Button className="bg-[#5865F2] hover:bg-[#4752C4] text-white rounded-full px-6 py-2 font-bold shadow-lg transition-transform hover:-translate-y-0.5">
              S'inscrire
            </Button>
          </Link>

          <div className="mt-8 md:mt-0">
            <p className="text-white font-bold text-sm">© {currentYear} Tekbot Academy</p>
          </div>
        </div>

      </div>
    </footer>
  );
}