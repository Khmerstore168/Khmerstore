import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Sun, Moon, LogIn, LogOut, User, FolderHeart, ShieldAlert, PlusCircle, Search, Globe, ChevronDown, ListFilter, Store } from 'lucide-react';

export default function Header({ setView, activeView, openShop }) {
  const { 
    activeUser, 
    logout, 
    language, 
    setLanguage, 
    theme, 
    setTheme, 
    searchQuery, 
    setSearchQuery, 
    t 
  } = useContext(AppContext);

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = async () => {
    const confirmation = window.confirm(
      language === 'kh' 
        ? 'តើអ្នកពិតជាចង់ចាកចេញពីគណនីរបស់អ្នកមែនទេ?' 
        : 'Are you sure you want to log out of your account?'
    );
    if (!confirmation) return;

    await logout();
    setView('home');
    setDropdownOpen(false);
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'kh' : 'en');
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const handlePostAdClick = () => {
    if (!activeUser) {
      setView('login');
    } else {
      setView('post-ad');
    }
  };

  const renderAvatar = (user) => {
    const initial = user.name ? user.name.charAt(0).toUpperCase() : 'U';
    return (
      <div className="avatar-circle flex-center" style={{ position: 'relative', overflow: 'hidden' }}>
        <span>{initial}</span>
        {user.avatar && (
          <img 
            src={user.avatar} 
            alt={user.name} 
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        )}
      </div>
    );
  };

  return (
    <header className="header-blur">
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '85px' }}>
        
        {/* Logo */}
        <div className="nav-link-container">
          <div style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }} onClick={() => setView('home')}>
            <img 
              src="/logo_transparent.png?v=2" 
              alt="KhmerStore Logo" 
              style={{ height: '74px', width: 'auto', objectFit: 'contain' }} 
            />
          </div>
          {activeView === 'home' && <span className="nav-active-dot" style={{ bottom: '-1px' }} />}
        </div>

        {/* Global Search Bar (Only visible on Home/Listings page) */}
        {(activeView === 'home' || activeView === 'listings') && (
          <div className="search-bar-container hide-on-mobile" style={{ position: 'relative', width: '350px' }}>
            <input
              type="text"
              placeholder={t('searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="form-control"
              style={{ paddingLeft: '40px', paddingRight: '16px', height: '40px', borderRadius: '20px' }}
            />
            <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          </div>
        )}

        {/* Controls & User Menu */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          
          {/* Language Switcher */}
          <button 
            onClick={toggleLanguage} 
            className="btn-ghost flex-center glow-primary" 
            style={{ display: 'flex', alignItems: 'center', gap: '8px', height: '40px', padding: '0 14px', borderRadius: '20px', cursor: 'pointer', transition: 'transform 0.2s' }}
            title={language === 'en' ? 'Switch to Khmer' : 'ប្តូរទៅភាសាអង់គ្លេស'}
            onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; }}
            onMouseOut={(e) => { e.currentTarget.style.transform = 'none'; }}
          >
            <img 
              src={language === 'kh' ? 'https://flagcdn.com/w40/kh.png' : 'https://flagcdn.com/w40/gb.png'} 
              alt={language === 'kh' ? 'Cambodia Flag' : 'UK Flag'} 
              style={{ width: '22px', height: '15px', objectFit: 'cover', borderRadius: '2px', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }}
            />
            <span style={{ fontSize: '0.85rem', fontWeight: 'bold', textTransform: 'uppercase' }}>
              {language === 'kh' ? 'KH' : 'EN'}
            </span>
          </button>

          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme} 
            className="btn-ghost flex-center theme-toggle-btn" 
            style={{ width: '40px', height: '40px', borderRadius: '50%', cursor: 'pointer' }}
            title={theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {/* Post Ad Button */}
          <button 
            onClick={handlePostAdClick} 
            className="btn btn-primary glow-primary"
            style={{ padding: '8px 16px', borderRadius: '20px', fontSize: '0.85rem' }}
          >
            <PlusCircle size={16} />
            <span className="hide-on-mobile">{t('postAd')}</span>
          </button>

          {/* User Auth Portal */}
          {activeUser ? (
            <div style={{ position: 'relative' }} className="nav-link-container">
              <div 
                onClick={() => setDropdownOpen(!dropdownOpen)}
                style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', padding: '4px 8px', borderRadius: '20px', border: '1px solid var(--border-color)', background: 'var(--bg-surface)' }}
              >
                {renderAvatar(activeUser)}
                <span className="hide-on-mobile" style={{ fontSize: '0.85rem', fontWeight: '600', maxWidth: '80px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {activeUser.name}
                </span>
                <ChevronDown size={14} style={{ color: 'var(--text-muted)' }} />
              </div>
              {['profile', 'my-ads', 'favorites', 'shop', 'admin'].includes(activeView) && (
                <span className="nav-active-dot" style={{ bottom: '-10px' }} />
              )}

              {/* Dropdown Menu */}
              {dropdownOpen && (
                <>
                  <div 
                    onClick={() => setDropdownOpen(false)} 
                    style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 99 }}
                  />
                  <div style={{ position: 'absolute', right: 0, top: '48px', width: '220px', borderRadius: 'var(--radius-md)', padding: '8px', zIndex: 100, boxShadow: 'var(--shadow-xl)', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)' }}>
                    <div style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-color)', marginBottom: '6px' }}>
                      <p style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-main)' }}>{activeUser.name}</p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textOverflow: 'ellipsis', overflow: 'hidden' }}>{activeUser.email}</p>
                      {activeUser.role === 'admin' && (
                        <span className="badge" style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--color-danger)', fontSize: '0.65rem', marginTop: '4px', display: 'inline-block' }}>
                          ADMIN
                        </span>
                      )}
                    </div>

                    <button 
                      onClick={() => { setView('profile'); setDropdownOpen(false); }}
                      className="btn-ghost" 
                      style={{ display: 'flex', width: '100%', alignItems: 'center', gap: '10px', padding: '10px', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', textAlign: 'left' }}
                    >
                      <User size={16} />
                      {t('profile')}
                    </button>

                    <button 
                      onClick={() => { setView('my-ads'); setDropdownOpen(false); }}
                      className="btn-ghost" 
                      style={{ display: 'flex', width: '100%', alignItems: 'center', gap: '10px', padding: '10px', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', textAlign: 'left' }}
                    >
                      <ListFilter size={16} />
                      {t('myAds')}
                    </button>

                    <button
                      onClick={() => { setView('favorites'); setDropdownOpen(false); }}
                      className="btn-ghost"
                      style={{ display: 'flex', width: '100%', alignItems: 'center', gap: '10px', padding: '10px', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', textAlign: 'left' }}
                    >
                      <FolderHeart size={16} />
                      {t('favorites')}
                    </button>

                    {/* Public storefront holding only this user's own ads */}
                    <button
                      onClick={() => { openShop?.(activeUser.id); setDropdownOpen(false); }}
                      className="btn-ghost"
                      style={{ display: 'flex', width: '100%', alignItems: 'center', gap: '10px', padding: '10px', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', textAlign: 'left', color: 'var(--color-primary)' }}
                    >
                      <Store size={16} />
                      {t('myShop')}
                    </button>

                    {activeUser.role === 'admin' && (
                      <button 
                        onClick={() => { setView('admin'); setDropdownOpen(false); }}
                        className="btn-ghost" 
                        style={{ display: 'flex', width: '100%', alignItems: 'center', gap: '10px', padding: '10px', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', textAlign: 'left', color: 'var(--color-danger)' }}
                      >
                        <ShieldAlert size={16} />
                        {t('adminDashboard')}
                      </button>
                    )}

                    <div style={{ height: '1px', background: 'var(--border-color)', margin: '6px 0' }} />

                    <button 
                      onClick={handleLogout}
                      className="btn-ghost" 
                      style={{ display: 'flex', width: '100%', alignItems: 'center', gap: '10px', padding: '10px', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', textAlign: 'left', color: 'var(--color-danger)' }}
                    >
                      <LogOut size={16} />
                      {t('logout')}
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <button 
              onClick={() => setView('login')}
              className="btn btn-outline"
              style={{ padding: '8px 16px', borderRadius: '20px', fontSize: '0.85rem' }}
            >
              <LogIn size={16} />
              <span>{t('login')}</span>
            </button>
          )}

        </div>
      </div>

      {/* Styled letter avatar inside Header */}
      <style>{`
        .avatar-circle {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
          color: white;
          font-weight: 700;
          font-size: 0.8rem;
          box-shadow: 0 2px 6px var(--color-primary-glow);
        }
      `}</style>
    </header>
  );
}
