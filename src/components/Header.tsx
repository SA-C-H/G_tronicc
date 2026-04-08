import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: id } });
      setIsMenuOpen(false);
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      (isScrolled || location.pathname !== '/') ? 'bg-slate-800 shadow-lg' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-3">
            <div className="bg-slate-900 rounded-lg overflow-hidden">
              <img
                src="/btronic-logo.png"
                alt="B-TRONIC AUTO"
                className="h-14 w-auto object-contain"
              />
            </div>
            <div>
              <h1 className="text-white font-bold text-xl tracking-wider">B-TRONIC AUTO</h1>
              <p className="text-cyan-400 text-xs font-semibold tracking-widest">Garage Professionnel</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-white hover:text-cyan-400 transition-colors font-medium">
              Accueil
            </button>
            <button onClick={() => navigate('/services')} className="text-white hover:text-cyan-400 transition-colors font-medium">
              Services
            </button>
            <button onClick={() => scrollToSection('about')} className="text-white hover:text-cyan-400 transition-colors font-medium">
              À propos
            </button>
            <button onClick={() => scrollToSection('gallery')} className="text-white hover:text-cyan-400 transition-colors font-medium">
              Galerie
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-white hover:text-cyan-400 transition-colors font-medium">
              Contact
            </button>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <a href="tel:70003438" className="flex items-center space-x-2 text-white hover:text-cyan-400 transition-colors">
              <Phone className="w-5 h-5" />
              <span className="font-semibold">70 00 34 38</span>
            </a>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-2 rounded-lg transition-all transform hover:scale-105 font-semibold"
            >
              Prendre rendez-vous
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white hover:text-cyan-400 transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-800 border-t border-slate-700">
            <div className="px-4 py-4 space-y-3">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left text-white hover:text-cyan-400 transition-colors font-medium py-2">
                Accueil
              </button>
              <button onClick={() => navigate('/services')} className="block w-full text-left text-white hover:text-cyan-400 transition-colors font-medium py-2">
                Services
              </button>
              <button onClick={() => scrollToSection('about')} className="block w-full text-left text-white hover:text-cyan-400 transition-colors font-medium py-2">
                À propos
              </button>
              <button onClick={() => scrollToSection('gallery')} className="block w-full text-left text-white hover:text-cyan-400 transition-colors font-medium py-2">
                Galerie
              </button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left text-white hover:text-cyan-400 transition-colors font-medium py-2">
                Contact
              </button>
              <div className="pt-4 border-t border-slate-700">
                <a href="tel:70003438" className="flex items-center space-x-2 text-white hover:text-cyan-400 transition-colors py-2">
                  <Phone className="w-5 h-5" />
                  <span className="font-semibold">70 00 34 38</span>
                </a>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="w-full bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-2 rounded-lg transition-all transform hover:scale-105 font-semibold mt-3"
                >
                  Prendre rendez-vous
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
