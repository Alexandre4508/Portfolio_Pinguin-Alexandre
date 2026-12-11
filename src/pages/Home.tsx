
import { ArrowRight, Network, Shield, Code, MapPin, GraduationCap, Briefcase, FlaskConical, Mic, Gamepad2, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import heroBg from '@/assets/hero-bg.jpeg';
import NetworkDiagram from '@/components/NetworkDiagram';
import avatar from '@/assets/alexandre-avatar.jpg';

const Home = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative text-white py-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/80 via-tech-blue-dark/70 to-secondary/80" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Texte (à gauche sur grand écran) */}
            <div className="animate-fade-in text-center lg:text-left">
              <img
                src={avatar}
                alt="Alexandre Pinguin"
                width={160}
                height={160}
                className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-white shadow-2xl mb-6 mx-auto lg:mx-0"
              />
              <h1 className="text-5xl md:text-7xl lg:text-6xl xl:text-7xl font-bold mb-6">
                {t('home.hero.title')}
              </h1>
              <h2 className="text-2xl md:text-3xl mb-8 text-blue-100">
                {t('home.hero.name')}
              </h2>
              <p className="text-xl md:text-2xl mb-12 text-blue-200 max-w-3xl mx-auto lg:mx-0">
                {t('home.hero.subtitle')}
              </p>
              <div className="flex flex-col md:flex-row gap-4 justify-center lg:justify-start">
                <Link 
                  to="/competences" 
                  className="bg-secondary hover:bg-secondary-dark px-8 py-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl"
                >
                  {t('home.hero.cta1')}
                  <ArrowRight className="ml-2" size={20} />
                </Link>
                <Link 
                  to="/projects" 
                  className="bg-transparent border-2 border-white hover:bg-white hover:text-primary px-8 py-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center"
                >
                  {t('home.hero.cta2')}
                </Link>
              </div>
            </div>

            {/* Schéma réseau animé (à droite sur grand écran) */}
            <div className="animate-fade-in">
              <NetworkDiagram variant="side" />
            </div>
          </div>
        </div>
      </section>

      {/* En 30 secondes */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <h3 className="text-3xl font-bold text-center mb-10 text-gray-800">{t('home.facts.title')}</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: MapPin, key: 'where' },
              { icon: GraduationCap, key: 'school' },
              { icon: Briefcase, key: 'job' },
              { icon: FlaskConical, key: 'path' },
              { icon: Mic, key: 'stage' },
              { icon: Gamepad2, key: 'free' },
            ].map(({ icon: Icon, key }, i) => (
              <div
                key={key}
                className="flex items-start gap-4 p-5 rounded-xl bg-gray-50 hover:bg-tech-blue-light transition-colors animate-slide-in"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <div className="bg-primary text-white p-2 rounded-lg shrink-0">
                  <Icon size={20} />
                </div>
                <p className="text-gray-700 leading-relaxed">{t(`home.facts.${key}`)}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border-2 border-primary/20 bg-gradient-to-br from-tech-blue-light to-white p-8 flex flex-col md:flex-row items-center gap-6">
            <div className="bg-primary text-white p-4 rounded-2xl shrink-0">
              <Sparkles size={36} />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h4 className="text-2xl font-bold text-gray-800 mb-2">{t('home.finder.title')}</h4>
              <p className="text-gray-600">{t('home.finder.desc')}</p>
            </div>
            <Link
              to="/competences"
              className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-semibold inline-flex items-center shrink-0 shadow-lg"
            >
              {t('home.finder.button')} <ArrowRight className="ml-2" size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">
            {t('home.features.title')}
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 animate-slide-in">
              <div className="bg-primary text-white p-4 rounded-lg w-fit mb-6">
                <Network size={32} />
              </div>
              <h4 className="text-xl font-bold mb-4 text-gray-800">{t('home.features.network.title')}</h4>
              <p className="text-gray-600">{t('home.features.network.desc')}</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 animate-slide-in" style={{animationDelay: '0.2s'}}>
              <div className="bg-secondary text-white p-4 rounded-lg w-fit mb-6">
                <Shield size={32} />
              </div>
              <h4 className="text-xl font-bold mb-4 text-gray-800">{t('home.features.security.title')}</h4>
              <p className="text-gray-600">{t('home.features.security.desc')}</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 animate-slide-in" style={{animationDelay: '0.4s'}}>
              <div className="bg-primary text-white p-4 rounded-lg w-fit mb-6">
                <Code size={32} />
              </div>
              <h4 className="text-xl font-bold mb-4 text-gray-800">{t('home.features.dev.title')}</h4>
              <p className="text-gray-600">{t('home.features.dev.desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-secondary to-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-6">
            {t('home.cta.title')}
          </h3>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            {t('home.cta.desc')}
          </p>
          <Link 
            to="/contact" 
            className="bg-white text-primary hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold transition-all duration-300 inline-flex items-center shadow-lg hover:shadow-xl"
          >
            {t('home.cta.button')}
            <ArrowRight className="ml-2" size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
