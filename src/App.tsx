import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND } from './config/brand';
import { HOLDINGS, type Holding, type VerticalId } from './data/portfolio';
import { HoldingDossier } from './components/HoldingDossier';
import { HomePage } from './pages/HomePage';
import { ApproachPage } from './pages/ApproachPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ContactPage } from './pages/ContactPage';

type PageId = 'home' | 'approach' | 'portfolio' | 'contact';

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Overview' },
  { id: 'approach', label: 'Approach' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Inquiries' },
];

export function App() {
  const [page, setPage] = useState<PageId>('home');
  const [activeVertical, setActiveVertical] = useState<VerticalId | 'All'>('All');
  const [selectedHolding, setSelectedHolding] = useState<Holding | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navigate = (nextPage: PageId) => {
    setPage(nextPage);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openVerticalInPortfolio = (vertical: VerticalId) => {
    setActiveVertical(vertical);
    navigate('portfolio');
  };

  const headerTransparent = page === 'home' && !scrolled && !mobileMenuOpen;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header
        className={`site-header ${headerTransparent ? 'is-transparent' : 'is-solid'}`}
      >
        <div className="container">
          <div className="header-inner">
            <button
              type="button"
              className="brand-btn"
              onClick={() => navigate('home')}
              aria-label={`${BRAND.name} home`}
            >
              <span className="brand-wordmark">{BRAND.name}</span>
            </button>

            <nav className="nav-desktop" aria-label="Primary navigation">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-link${page === item.id ? ' is-active' : ''}`}
                  aria-current={page === item.id ? 'page' : undefined}
                  onClick={() => navigate(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="mobile-nav-drawer" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`mobile-nav-link${page === item.id ? ' is-active' : ''}`}
                onClick={() => navigate(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </header>

      <main style={{ flex: 1 }}>
        {page === 'home' && (
          <HomePage
            onNavigate={navigate}
            onSelectVertical={openVerticalInPortfolio}
            onSelectHolding={setSelectedHolding}
          />
        )}
        {page === 'approach' && (
          <ApproachPage
            onSelectVertical={openVerticalInPortfolio}
            onNavigate={navigate}
          />
        )}
        {page === 'portfolio' && (
          <PortfolioPage
            activeVertical={activeVertical}
            onChangeVertical={setActiveVertical}
            selectedHoldingId={selectedHolding?.id ?? null}
            onSelectHolding={setSelectedHolding}
          />
        )}
        {page === 'contact' && <ContactPage />}
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-row">
            <span className="brand-wordmark">{BRAND.name}</span>
            <nav className="footer-nav" aria-label="Footer navigation">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="footer-link"
                  onClick={() => navigate(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="footer-meta-row">
            <span>{BRAND.citiesDisplay}</span>
            <span>{BRAND.email}</span>
            <span>{BRAND.copyright}</span>
          </div>
        </div>
      </footer>

      <HoldingDossier
        holding={selectedHolding}
        allHoldings={HOLDINGS}
        onClose={() => setSelectedHolding(null)}
        onSelectHolding={setSelectedHolding}
      />
    </div>
  );
}

export default App;
