import React from 'react';
import { School, Heart, Users, Calendar, Target, X, Languages } from 'lucide-react';
import { translations } from './translations';

const Modal = ({ isOpen, onClose, children }: { isOpen: boolean; onClose: () => void; children: React.ReactNode }) => {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-8 max-w-lg w-full relative shadow-xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
        {children}
      </div>
    </div>
  );
};

const ImpactCard = ({ amount, description }: { amount: number; description: string }) => (
  <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] border border-gray-100">
    <div className="flex items-center gap-2 text-2xl font-bold tracking-wider text-navy mb-2 uppercase">
      {amount}€
    </div>
    <p className="text-gray-800">{description}</p>
  </div>
);

const ProgressBar = ({ current, target }: { current: number; target: number }) => {
  const percentage = Math.min((current / target) * 100, 100);
  return (
    <div className="w-full bg-gray-100/50 backdrop-blur-sm rounded-full h-3 mb-4">
      <div
        className="bg-progress h-3 rounded-full transition-all duration-500 ease-out"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
};

function App() {
  const [donationAmount, setDonationAmount] = React.useState<number | ''>(72);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [language, setLanguage] = React.useState<'fr' | 'en'>('en');
  const currentAmount = 6015;
  const progressAmount = 3000; // Amount for progress bar display only
  const targetAmount = 65000;

  const t = translations[language];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Floating Donation Button */}
      <a
        href={`https://www.helloasso.com/associations/super-novae/formulaires/1${language === 'en' ? '/en' : ''}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex flex-col items-center"
      >
        <span className="uppercase tracking-wider">{t.hero.floatingButton}</span>
        <span className="text-xs italic mt-1">{language === 'fr' ? '100 % sécurisé – paiement protégé' : '100% secure – protected payment'}</span>
      </a>

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
          <img 
            src="//c5ceaa4e16cfaa43c4e175e2d8739333.cdn.bubble.io/f1737549126604x138366551156432480/logo-sn.jpeg"
            alt="Super-Novae Logo"
            className="h-8 w-auto rounded"
          />
          <div className="w-px h-6 bg-gray-200" />
          <span className="text-navy font-bold">impact.super-novae.org</span>
          </div>
          <button
            onClick={() => setLanguage(lang => lang === 'fr' ? 'en' : 'fr')}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 hover:bg-white/80 transition-colors text-navy"
          >
            {language === 'fr' ? '🇬🇧' : '🇫🇷'}
            <span className="font-medium uppercase">{language === 'fr' ? 'EN' : 'FR'}</span>
          </button>
        </div>
      </header>

      {/* Urgent Banner */}
      <div className="bg-red-600 text-white py-3 px-4 text-center font-semibold tracking-wide">
        {t.hero.banner}
      </div>

      {/* Hero Section */}
      <div className="relative h-[60vh] overflow-hidden">
        <img
          src="//c5ceaa4e16cfaa43c4e175e2d8739333.cdn.bubble.io/f1743170121118x142246949728521920/WhatsApp%20Image%202025-03-28%20at%2012.12.49.jpeg"
          alt="Super-Novae Impact Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
          <h1 className="font-['Poppins'] font-bold text-4xl md:text-6xl mb-4 tracking-wider uppercase bg-clip-text text-transparent bg-gradient-to-r from-white to-rose-beige">Super-Novae Impact</h1>
          <p className="text-xl md:text-3xl tracking-wide font-light">{t.hero.subtitle}</p>
          <p className="text-lg md:text-xl mb-12 tracking-wide font-light italic">{t.hero.welcome}</p>
          <div className="flex gap-4">
            <a href="#donate" className="bg-white/90 hover:bg-white text-navy font-semibold py-4 px-10 rounded-full transition-all duration-300 hover:scale-105 uppercase tracking-wider backdrop-blur-sm">
              {t.hero.donate}
            </a>
            <a
              href="https://super-novae.org"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-navy/90 hover:bg-navy text-white font-semibold py-4 px-10 rounded-full transition-all duration-300 hover:scale-105 uppercase tracking-wider backdrop-blur-sm"
            >
              {t.hero.website}
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* About Section */}
        <div className="mb-12 bg-white/80 backdrop-blur-sm rounded-xl p-8 shadow-lg border border-gray-100">
          <h2 className="text-3xl font-bold mb-6 tracking-wider uppercase text-navy">{t.about.title}</h2>
          <div className="text-gray-800 space-y-4 text-lg">
            {t.about.description.map((text, index) => (
              <p key={index}>{text}</p>
            ))}
          </div>
        </div>

        {/* Campaign Info */}
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold mb-8 tracking-wider uppercase text-navy text-left">{t.campaign.title}</h2>
          <div className="flex justify-center mb-12">
            <img
              src="//c5ceaa4e16cfaa43c4e175e2d8739333.cdn.bubble.io/f1743126092520x815521461235586000/WhatsApp%20Image%202025-03-27%20at%2017.56.09.jpeg"
              alt="Children in temporary learning space"
              className="rounded-lg max-w-full h-auto shadow-lg"
            />
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-8 shadow-lg border border-gray-100 text-left">
            <h3 className="text-2xl font-bold mb-6 tracking-wider uppercase text-navy">{t.campaign.about.title}</h3>
            <div className="text-lg text-gray-700 space-y-6">
              {t.campaign.about.content.map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Progress Section */}
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-8 shadow-lg border border-gray-100 mb-12">
          <div className="text-center mb-4">
            <span className="text-2xl sm:text-3xl font-bold tracking-wider text-navy">{t.progress.goal}: {targetAmount.toLocaleString()}€</span>
          </div>
          <ProgressBar current={progressAmount} target={targetAmount} />
          <p className="text-xs sm:text-sm text-gray-600 text-center mt-2">{t.progress.update}</p>
          <p className="text-xl sm:text-2xl font-bold tracking-wider text-navy text-center mt-2">{t.progress.raised}: {currentAmount.toLocaleString()}€</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 mb-8">
            <div className="text-center">
              <School className="w-10 h-10 text-navy mx-auto mb-3" />
              <p className="font-bold text-xl tracking-wider uppercase">{t.progress.stats.spaces}</p>
              <p className="text-gray-800">{t.progress.stats.spacesDesc}</p>
            </div>
            <div className="text-center">
              <Users className="w-10 h-10 text-navy mx-auto mb-3" />
              <p className="font-bold text-xl tracking-wider uppercase">{t.progress.stats.children}</p>
              <p className="text-gray-800">{t.progress.stats.childrenDesc}</p>
            </div>
            <div className="text-center">
              <Calendar className="w-10 h-10 text-navy mx-auto mb-3" />
              <p className="font-bold text-xl tracking-wider uppercase">{t.progress.stats.months}</p>
              <p className="text-gray-800">{t.progress.stats.monthsDesc}</p>
            </div>
            <div className="text-center">
              <Target className="w-10 h-10 text-navy mx-auto mb-3" />
              <p className="font-bold text-xl tracking-wider uppercase">{t.progress.stats.target}</p>
              <p className="text-gray-800">{t.progress.stats.targetDesc}</p>
            </div>
          </div>
          <div className="relative pt-[56.25%] mt-8">
            <iframe
              src="https://www.youtube.com/embed/FQlcCOTuvqg"
              title="Super-Novae Impact Video"
              className="absolute top-0 left-0 w-full h-full rounded-xl"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <p className="text-sm text-gray-500 italic text-center mt-2">
            {t.progress.credits.images};<br />
            {t.progress.credits.director};<br />
            {t.progress.credits.editing}
          </p>
        </div>

        {/* Funding Goals */}
        <div className="mb-12 bg-white/80 backdrop-blur-sm rounded-xl p-8 shadow-lg border border-gray-100">
          <h3 className="text-2xl font-bold mb-6 tracking-wider uppercase text-navy">{t.funding.title}</h3>
          <p className="text-lg mb-6">
            {t.funding.description}
          </p>
          
          <div className="space-y-6">
            <div>
              <h4 className="text-xl font-semibold mb-2">{t.funding.exceed.title}</h4>
              <p className="text-gray-600">
                {t.funding.exceed.content}
              </p>
            </div>
            
            <div>
              <h4 className="text-xl font-semibold mb-2">{t.funding.notMet.title}</h4>
              <p className="text-gray-600">
                {t.funding.notMet.content}
              </p>
            </div>
            
            <div>
              <p className="text-gray-600">
                {t.funding.taxInfo}
              </p>
            </div>
            
            <p className="text-lg font-semibold text-center">
              {t.funding.conclusion}
            </p>
          </div>
        </div>

        {/* Donation Section */}
        <div id="donate">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-8 shadow-lg border border-gray-100">
            <h4 className="text-2xl font-bold mb-6 tracking-wider uppercase text-navy">{t.donation.section.title}</h4>
            <a
              href={`https://www.helloasso.com/associations/super-novae/formulaires/1${language === 'en' ? '/en' : ''}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-navy hover:bg-navy/90 text-white font-semibold py-4 px-6 rounded-full transition-all duration-300 hover:scale-[1.02] uppercase tracking-wider text-center mb-4"
            >
              {language === 'fr' ? 'FAIRE UN DON' : 'DONATE'}
            </a>
            <p className="text-center text-gray-700 mb-4">
              {language === 'fr' 
                ? "Donnez ici, vous allez être redirigé.e vers notre partenaire de paiement HelloAsso."
                : "Donate here, you will be redirected to our payment partner HelloAsso."}
            </p>
            <div className="flex items-center justify-center gap-4 mb-4">
              <img
                src="//c5ceaa4e16cfaa43c4e175e2d8739333.cdn.bubble.io/f1746525166388x383311730086369540/Capture%20d%E2%80%99e%CC%81cran%202025-05-06%20a%CC%80%2011.50.33.png"
                alt="Payment methods"
                className="h-12"
              />
            </div>
            <p className="text-center text-gray-600 text-sm">
              {language === 'fr'
                ? "100 % sécurisé – paiement protégé."
                : "100% secure – protected payment."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
