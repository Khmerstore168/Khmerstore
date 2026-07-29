import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Smartphone, MapPin, Mail, Send } from 'lucide-react';

export default function Footer({ setView }) {
  const { t, settings, language } = useContext(AppContext);
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ padding: '60px 0 30px 0', marginTop: '60px', transition: 'background-color var(--transition-normal)' }} className="footer-khmer">
      <div className="container">
        
        {/* Main Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px', marginBottom: '40px' }}>
          
          {/* Column 1: Brand Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <img 
                src="/logo_transparent.png" 
                alt="KhmerStore Logo" 
                style={{ width: '32px', height: '32px', objectFit: 'contain' }} 
              />
              <span className="gradient-text" style={{ fontSize: '1.25rem', fontWeight: '800', letterSpacing: '-0.5px' }}>
                KhmerStore
              </span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '20px', lineHeight: '1.6' }}>
              {t('footerDesc')}
            </p>
          </div>

          {/* Column 2: Categories */}
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '18px', color: 'var(--text-main)' }}>
              {t('listings')}
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <li>
                <button onClick={() => setView('home')} className="btn-ghost" style={{ padding: '0', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
                  {t('laptop')}
                </button>
              </li>
              <li>
                <button onClick={() => setView('home')} className="btn-ghost" style={{ padding: '0', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
                  {t('desktop')}
                </button>
              </li>
              <li>
                <button onClick={() => setView('home')} className="btn-ghost" style={{ padding: '0', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
                  {t('monitor')}
                </button>
              </li>
              <li>
                <button onClick={() => setView('home')} className="btn-ghost" style={{ padding: '0', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
                  {t('accessories')}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '18px', color: 'var(--text-main)' }}>
              {t('quickNav')}
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <li>
                <button onClick={() => setView('home')} className="btn-ghost" style={{ padding: '0', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
                  {t('home')}
                </button>
              </li>
              <li>
                <button onClick={() => setView('my-ads')} className="btn-ghost" style={{ padding: '0', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
                  {t('myAds')}
                </button>
              </li>
              <li>
                <button onClick={() => setView('favorites')} className="btn-ghost" style={{ padding: '0', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
                  {t('favorites')}
                </button>
              </li>
              <li>
                <button onClick={() => setView('profile')} className="btn-ghost" style={{ padding: '0', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
                  {t('profile')}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '18px', color: 'var(--text-main)' }}>
              {t('contactUs')}
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <MapPin size={16} style={{ color: 'var(--color-primary)' }} />
                <span>
                  {language === 'en' 
                    ? (settings.contactAddressEn || 'Phnom Penh, Cambodia') 
                    : (settings.contactAddressKh || 'ភ្នំពេញ, កម្ពុជា')}
                </span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Smartphone size={16} style={{ color: 'var(--color-primary)' }} />
                <span>{settings.contactPhone || '+855 (0) 12 345 678'}</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Mail size={16} style={{ color: 'var(--color-primary)' }} />
                <span style={{ wordBreak: 'break-all' }}>{settings.contactEmail || 'support@khmerstore.com'}</span>
              </li>
              {settings.contactTelegram && (
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Send size={16} style={{ color: 'var(--color-primary)' }} />
                  <a 
                    href={`https://t.me/${settings.contactTelegram}`} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color var(--transition-fast)' }}
                    onMouseEnter={(e) => e.target.style.color = 'var(--color-primary)'}
                    onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
                  >
                    Telegram: @{settings.contactTelegram}
                  </a>
                </li>
              )}
            </ul>
          </div>

        </div>

        {/* Khmer Decorative Divider */}
        <div className="footer-divider-khmer" style={{ margin: '30px 0', textAlign: 'center', position: 'relative' }}>
          <div style={{
            height: '2px',
            background: 'linear-gradient(90deg, transparent 0%, #d4a45b 15%, #c41e3a 35%, #d4a45b 50%, #c41e3a 65%, #d4a45b 85%, transparent 100%)',
            margin: '0 auto',
            position: 'relative'
          }} />
          <span style={{
            position: 'absolute',
            top: '-12px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'var(--bg-surface)',
            padding: '0 16px',
            color: '#d4a45b',
            fontSize: '1.2rem',
            opacity: 0.7
          }}>🌾</span>
        </div>

        {/* Bottom Bar */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          <p>© {currentYear} KhmerStore Co., Ltd. {t('allRights')}</p>
          <div style={{ display: 'flex', gap: '20px' }}>
            <span style={{ cursor: 'pointer' }}>{t('privacyPolicy')}</span>
            <span style={{ cursor: 'pointer' }}>{t('termsOfUse')}</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
