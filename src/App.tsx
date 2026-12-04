import { useState } from 'react';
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

  const navigate = (nextPage: PageId) => {
    setPage(nextPage);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openVerticalInPortfolio = (vertical: VerticalId) => {
    setActiveVertical(vertical);
    navigate('portfolio');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="site-header">
        <div className="container">
          <div className="header-inner">
            <button
              type="button"
              className="brand-btn"
              onClick={() => navigate('home')}
              aria-label={`${BRAND.name} home`}
            >
              <span className="monogram-box" aria-hidden="true">
                {BRAND.monogram}
              </span>
              <span className="brand-text">
                <span className="brand-name">{BRAND.name}</span>
                <span className="brand-sub">{BRAND.descriptor}</span>
              </span>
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
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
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
          <div className="footer-top">
            <div>
              <div className="footer-brand">
                <span className="footer-monogram" aria-hidden="true">
                  {BRAND.monogram}
                </span>
                <span
                  className="serif"
                  style={{ fontSize: 19, letterSpacing: '0.14em', textTransform: 'uppercase' }}
                >
                  {BRAND.name}
                </span>
              </div>
              <p className="footer-desc">{BRAND.inquiriesNotice}</p>
            </div>

            <div>
              <span className="micro-light">Navigation</span>
              <div className="footer-nav">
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
              </div>
            </div>

            <div>
              <span className="micro-light">Correspondence</span>
              <span className="footer-contact-val">{BRAND.email}</span>
              <span className="footer-cities">{BRAND.citiesDisplay}</span>
            </div>
          </div>

          <div className="footer-bottom">
            <span>{BRAND.name}</span>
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
