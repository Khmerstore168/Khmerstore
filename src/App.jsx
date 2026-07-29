import React, { useState, useContext, useEffect, useCallback } from 'react';
import { AppContext } from './context/AppContext';
import { locations, categories } from './data/mockData';
import Header from './components/Header';
import Footer from './components/Footer';
import ProductCard from './components/ProductCard';
import ProductDetail from './components/ProductDetail';
import LoginRegister from './components/LoginRegister';
import PostAd from './components/PostAd';
import UserDashboard from './components/UserDashboard';
import AdminDashboard from './components/AdminDashboard';
import SellerShop from './components/SellerShop';
import Select from './components/Select';
import { Search, MapPin, SlidersHorizontal, Sparkles, AlertCircle, Laptop, Monitor, Tv, Keyboard, RefreshCw, X, Tag, DollarSign, Smartphone, Car, Bike, Home, Sofa, Shirt, ChevronDown } from 'lucide-react';

// #/shop/<userId> — the shareable seller storefront route
const SHOP_HASH = /^#\/shop\/([^/?#]+)/;

export default function App() {
  const {
    listings,
    users,
    settings,
    language,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedLocation,
    setSelectedLocation,
    priceRange,
    setPriceRange,
    selectedCondition,
    setSelectedCondition,
    t
  } = useContext(AppContext);

  const [view, setView] = useState('home'); // home, shop, detail, login, post-ad, profile, my-ads, favorites, admin
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [locationSearchQuery, setLocationSearchQuery] = useState('');

  // Seller storefront being viewed, and where the detail page should go "back" to
  const [shopUserId, setShopUserId] = useState(null);
  const [detailOrigin, setDetailOrigin] = useState('home');

  // Price inputs state
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  // --- Shop deep-linking -------------------------------------------------
  // A customer who opens #/shop/<id> lands directly on that seller's shop.
  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash;
      if (hash === '#/OwnerControl-Login') {
        setView('admin-login');
      } else {
        const match = hash.match(SHOP_HASH);
        if (match) {
          setShopUserId(decodeURIComponent(match[1]));
          setDetailOrigin('shop');
          setView('shop');
        }
      }
    };

    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);

  // Keep the address bar in sync so the link stays copyable and survives a
  // refresh. replaceState does not fire hashchange, so this cannot loop.
  useEffect(() => {
    if (view === 'admin-login') {
      if (window.location.hash !== '#/OwnerControl-Login') {
        window.history.replaceState(null, '', '#/OwnerControl-Login');
      }
    } else {
      const onShopRoute = (view === 'shop' || (view === 'detail' && detailOrigin === 'shop')) && shopUserId;

      if (onShopRoute) {
        const sellerProfile = users.find(u => u.id === shopUserId || u.name === shopUserId);
        const nameOrId = sellerProfile ? sellerProfile.name : shopUserId;
        const target = `#/shop/${encodeURIComponent(nameOrId)}`;
        if (window.location.hash !== target) {
          window.history.replaceState(null, '', target);
        }
      } else if (SHOP_HASH.test(window.location.hash) || window.location.hash === '#/OwnerControl-Login') {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    }
  }, [view, shopUserId, detailOrigin, users]);

  const openShop = useCallback((userId) => {
    setShopUserId(userId);
    setDetailOrigin('shop');
    setView('shop');
    window.scrollTo({ top: 0 });
  }, []);

  // ProductCard only knows setView; wrapping it lets us remember whether the
  // detail page was opened from the marketplace or from inside a shop.
  const openDetailFrom = useCallback((origin) => (nextView) => {
    setDetailOrigin(origin);
    setView(nextView);
    window.scrollTo({ top: 0 });
  }, []);

  // Any plain navigation away from a shop drops the shop context
  const navigate = useCallback((nextView) => {
    if (nextView !== 'shop' && nextView !== 'detail') {
      setDetailOrigin('home');
    }
    setView(nextView);
  }, []);

  // Category counts builder
  const getCategoryCount = (catId) => {
    return listings.filter(l => l.category === catId).length;
  };

  // Map category icons
  const getCategoryIcon = (catId, size = 18) => {
    switch (catId) {
      case 'laptop': return <Laptop size={size} />;
      case 'desktop': return <Monitor size={size} />;
      case 'monitor': return <Tv size={size} />;
      case 'phone_tablet': return <Smartphone size={size} />;
      case 'car': return <Car size={size} />;
      case 'motorcycle': return <Bike size={size} />;
      case 'real_estate': return <Home size={size} />;
      case 'furniture': return <Sofa size={size} />;
      case 'fashion': return <Shirt size={size} />;
      case 'accessories': return <Keyboard size={size} />;
      default: return <Laptop size={size} />;
    }
  };

  // Dropdown option sets (rebuilt on language change so labels stay localized)
  const locationOptions = [
    { value: 'all', label: t('allLocations') },
    ...locations.map(loc => ({
      value: loc.id,
      label: language === 'en' ? loc.nameEn : loc.nameKh,
      count: listings.filter(l => l.location === loc.id).length
    }))
  ];

  const conditionOptions = [
    { value: 'all', label: t('anyCondition') },
    { value: 'new', label: t('new') },
    { value: 'likenew', label: t('likeNew') },
    { value: 'used', label: t('used') }
  ];

  // Reset Filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedLocation('all');
    setSelectedCondition('all');
    setMinPrice('');
    setMaxPrice('');
  };

  // Filter listings
  const filteredListings = listings.filter(item => {
    // Search query match
    if (searchQuery) {
      const q = searchQuery.toLowerCase().normalize('NFC').trim();
      
      // Get category translation
      const categoryObj = categories.find(c => c.id === item.category);
      const catEn = categoryObj ? categoryObj.nameEn.toLowerCase().normalize('NFC') : '';
      const catKh = categoryObj ? categoryObj.nameKh.toLowerCase().normalize('NFC') : '';

      // Get location translation
      const locationObj = locations.find(l => l.id === item.location);
      const locEn = locationObj ? locationObj.nameEn.toLowerCase().normalize('NFC') : '';
      const locKh = locationObj ? locationObj.nameKh.toLowerCase().normalize('NFC') : '';

      // Get condition translation
      const condEn = item.condition.toLowerCase().normalize('NFC');
      let condKh = '';
      if (item.condition.toLowerCase() === 'new') condKh = 'ថ្មី';
      else if (item.condition.toLowerCase() === 'like new') condKh = 'ស្ទើរតែថ្មី';
      else if (item.condition.toLowerCase() === 'used') condKh = 'មួយទឹក';

      const title = item.title.toLowerCase().normalize('NFC');
      const desc = item.description.toLowerCase().normalize('NFC');

      const matchesSearch = 
        title.includes(q) || 
        desc.includes(q) || 
        catEn.includes(q) || 
        catKh.includes(q) || 
        locEn.includes(q) || 
        locKh.includes(q) || 
        condEn.includes(q) || 
        condKh.includes(q);

      if (!matchesSearch) {
        return false;
      }
    }
    // Category match
    if (selectedCategory !== 'all' && item.category !== selectedCategory) {
      return false;
    }
    // Location match
    if (selectedLocation !== 'all' && item.location !== selectedLocation) {
      return false;
    }
    // Condition match
    if (selectedCondition !== 'all' && item.condition.toLowerCase().replace(' ', '') !== selectedCondition.toLowerCase()) {
      return false;
    }
    // Min Price match
    if (minPrice && item.price < parseFloat(minPrice)) {
      return false;
    }
    // Max Price match
    if (maxPrice && item.price > parseFloat(maxPrice)) {
      return false;
    }
    return true;
  });

  // Featured listings (always matching search terms but flagged featured)
  const featuredListings = filteredListings.filter(item => item.featured);
  // Recent listings (regular list order)
  const recentListings = filteredListings.filter(item => !item.featured);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      
      {/* Background Ambient Glow Orbs */}
      <div className="ambient-glow-orb-1" />
      <div className="ambient-glow-orb-2" />
      
      {/* Top Banner Announcements */}
      {showAnnouncement && (settings.announcementEn || settings.announcementKh) && (
        <div style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))', color: 'white', fontSize: '0.85rem', padding: '10px 20px', transition: 'all 0.3s' }}>
          <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <AlertCircle size={16} />
              <span style={{ fontWeight: '500' }}>
                {language === 'en' ? settings.announcementEn : settings.announcementKh}
              </span>
            </div>
            <button 
              onClick={() => setShowAnnouncement(false)}
              className="flex-center" 
              style={{ background: 'rgba(255,255,255,0.2)', border: 'none', width: '22px', height: '22px', borderRadius: '50%', color: 'white', cursor: 'pointer' }}
            >
              <X size={12} />
            </button>
          </div>
        </div>
      )}

      {/* Navigation Header */}
      <Header setView={navigate} activeView={view} openShop={openShop} />

      {/* Main View Area */}
      <main style={{ flex: 1, minHeight: 'calc(100vh - 140px)' }}>
        
        {/* Render View: HOME */}
        {view === 'home' && (
          <div>
            {/* Hero search section */}
            <div style={{ background: 'linear-gradient(180deg, var(--color-primary-glow) 0%, rgba(6, 182, 212, 0.03) 50%, transparent 100%)', padding: '70px 0 50px 0', borderBottom: '1px solid var(--border-color)', position: 'relative', overflow: 'hidden' }}>
              
              {/* Decorative glows */}
              <div style={{ position: 'absolute', top: '20%', left: '15%', width: '150px', height: '150px', borderRadius: '50%', background: 'var(--color-primary)', filter: 'blur(100px)', opacity: 0.15, pointerEvents: 'none' }} />
              <div style={{ position: 'absolute', bottom: '10%', right: '15%', width: '150px', height: '150px', borderRadius: '50%', background: 'var(--color-secondary)', filter: 'blur(100px)', opacity: 0.15, pointerEvents: 'none' }} />

              <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                
                <span className="badge badge-new" style={{ padding: '6px 12px', fontSize: '0.7rem', gap: '6px', marginBottom: '16px' }}>
                  <Sparkles size={12} />
                  <span>{t('appName')} 2026</span>
                </span>
                
                <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '14px', lineHeight: '1.2', color: 'var(--text-main)' }}>
                  {t('heroTitle')}{' '}
                  <span className="gradient-text">{language === 'en' ? 'Cambodia' : t('cambodia')}</span>
                </h1>

                <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '550px', margin: '0 auto 30px auto', lineHeight: '1.6' }}>
                  {t('heroSubtitle')}
                </p>

                {/* Hero Search input */}
                <div style={{ maxWidth: '600px', margin: '0 auto 20px auto', display: 'flex', gap: '10px' }}>
                  <div style={{ position: 'relative', flex: 1 }}>
                    <input 
                      type="text" 
                      placeholder={t('searchPlaceholder')}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="form-control glow-primary animate-fade"
                      style={{ paddingLeft: '44px', height: '52px', borderRadius: 'var(--radius-md)', fontSize: '1rem', boxShadow: 'var(--shadow-md)' }}
                    />
                    <Search size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  </div>
                </div>

                {/* Quick search tags */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '40px' }} className="animate-fade">
                  <button onClick={() => setSearchQuery('MacBook')} className="quick-tag">💻 MacBook</button>
                  <button onClick={() => setSearchQuery('iPhone')} className="quick-tag">📱 iPhone</button>
                  <button onClick={() => setSearchQuery('RTX')} className="quick-tag">🎮 RTX</button>
                  <button onClick={() => setSearchQuery(language === 'en' ? 'Phnom Penh' : 'ភ្នំពេញ')} className="quick-tag">📍 {language === 'en' ? 'Phnom Penh' : 'ភ្នំពេញ'}</button>
                  <button onClick={() => setSearchQuery('Toyota')} className="quick-tag">🚗 Toyota</button>
                </div>

                {/* Categories quick list */}
                <div className="category-scroll-container">
                  
                  {/* Category: All */}
                  <button 
                    onClick={() => setSelectedCategory('all')}
                    style={{ 
                      display: 'flex', 
                      flexDirection: 'column', 
                      alignItems: 'center', 
                      background: 'none', 
                      border: 'none', 
                      cursor: 'pointer', 
                      gap: '8px'
                    }}
                    className="category-btn"
                  >
                    <div style={{ 
                      position: 'relative',
                      width: '76px', 
                      height: '76px', 
                      borderRadius: '50%', 
                      background: selectedCategory === 'all' ? 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))' : 'var(--glass-bg)',
                      backdropFilter: 'blur(8px)',
                      border: selectedCategory === 'all' ? '2px solid var(--color-primary)' : '1px solid var(--glass-border)',
                      boxShadow: selectedCategory === 'all' ? '0 4px 15px var(--color-primary-glow)' : 'var(--shadow-sm)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '32px',
                      transition: 'all var(--transition-normal)'
                    }}>
                      🛍️
                    </div>
                    <span style={{ 
                      fontSize: '0.85rem', 
                      fontWeight: '700', 
                      color: selectedCategory === 'all' ? 'var(--color-primary)' : 'var(--text-muted)' 
                    }}>
                      {t('all')}
                    </span>
                  </button>

                  {categories.map(cat => (
                    <button 
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      style={{ 
                        display: 'flex', 
                        flexDirection: 'column', 
                        alignItems: 'center', 
                        background: 'none', 
                        border: 'none', 
                        cursor: 'pointer', 
                        gap: '8px'
                      }}
                      className="category-btn"
                    >
                      <div style={{ 
                        position: 'relative',
                        width: '76px', 
                        height: '76px', 
                        borderRadius: '50%', 
                        background: selectedCategory === cat.id ? 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))' : 'var(--glass-bg)',
                        backdropFilter: 'blur(8px)',
                        border: selectedCategory === cat.id ? '2px solid var(--color-primary)' : '1px solid var(--glass-border)',
                        boxShadow: selectedCategory === cat.id ? '0 4px 15px var(--color-primary-glow)' : 'var(--shadow-sm)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '2px',
                        transition: 'all var(--transition-normal)'
                      }}>
                        <img 
                          src={`/images/${cat.id === 'accessories' ? 'keyboard' : cat.id}_1.png`} 
                          alt={cat.nameEn} 
                          style={{ 
                            width: '100%', 
                            height: '100%', 
                            borderRadius: '50%', 
                            objectFit: 'cover',
                            border: '1px solid var(--border-color)',
                            backgroundColor: 'white'
                          }} 
                        />
                        {/* Count Badge on the circle */}
                        <span className="category-count-badge" style={{
                          position: 'absolute',
                          top: '-4px',
                          right: '-4px',
                          fontSize: '0.65rem',
                          fontWeight: '700',
                          background: selectedCategory === cat.id ? 'var(--color-secondary)' : 'var(--color-primary)',
                          color: 'white',
                          borderRadius: '10px',
                          padding: '2px 6px',
                          border: '2px solid var(--bg-surface)',
                          boxShadow: 'var(--shadow-sm)',
                          zIndex: 2
                        }}>
                          {getCategoryCount(cat.id)}
                        </span>
                      </div>
                      <span style={{ 
                        fontSize: '0.85rem', 
                        fontWeight: '700', 
                        color: selectedCategory === cat.id ? 'var(--color-primary)' : 'var(--text-muted)' 
                      }}>
                        {language === 'en' ? cat.nameEn : cat.nameKh}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Filter toolbar & Product Grid container */}
            <div className="container" style={{ padding: '40px 20px' }}>
              
              <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '30px' }} className="main-layout">
                
                {/* Left Side: Advanced Filters */}
                <div className="glass hide-on-mobile" style={{ borderRadius: 'var(--radius-lg)', padding: '24px', height: 'fit-content' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <SlidersHorizontal size={16} />
                      {t('filters')}
                    </h3>
                    <button
                      onClick={handleResetFilters}
                      className="btn-ghost flex-center"
                      style={{ fontSize: '0.75rem', gap: '4px', cursor: 'pointer', padding: '4px' }}
                      title={t('reset')}
                    >
                      <RefreshCw size={12} />
                      {t('reset')}
                    </button>
                  </div>

                  {/* Filter 1: Location */}
                  <div className="form-group" style={{ marginBottom: '20px' }}>
                    <label className="form-label">{t('location')}</label>
                    <button 
                      type="button"
                      onClick={() => setShowLocationModal(true)}
                      className="ks-select__trigger glow-primary"
                      style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'space-between', 
                        width: '100%', 
                        height: '40px',
                        padding: '0 14px',
                        background: 'var(--bg-surface)',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-md)',
                        color: 'var(--text-main)',
                        cursor: 'pointer',
                        fontSize: '0.95rem'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <MapPin size={16} style={{ color: 'var(--text-muted)' }} />
                        <span>
                          {selectedLocation === 'all' 
                            ? t('allLocations') 
                            : (locations.find(l => l.id === selectedLocation)?.[language === 'en' ? 'nameEn' : 'nameKh'] || t('allLocations'))}
                        </span>
                      </div>
                      <ChevronDown size={16} style={{ color: 'var(--text-muted)' }} />
                    </button>
                  </div>

                  {/* Filter 2: Condition */}
                  <div className="form-group" style={{ marginBottom: '20px' }}>
                    <label className="form-label">{t('condition')}</label>
                    <Select
                      value={selectedCondition}
                      onChange={setSelectedCondition}
                      options={conditionOptions}
                      icon={<Tag size={14} />}
                      ariaLabel={t('condition')}
                    />
                  </div>

                  {/* Filter 3: Price range input */}
                  <div className="form-group" style={{ marginBottom: '10px' }}>
                    <label className="form-label">{t('priceRangeUsd')}</label>
                    <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                      <div style={{ position: 'relative', flex: 1 }}>
                        <input
                          type="number"
                          placeholder={t('minLabel')}
                          value={minPrice}
                          onChange={(e) => setMinPrice(e.target.value)}
                          className="form-control"
                          style={{ height: '40px', fontSize: '0.82rem', padding: '0 8px', textAlign: 'center' }}
                          aria-label={t('minLabel')}
                        />
                      </div>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: '500' }}>{t('toLabel')}</span>
                      <div style={{ position: 'relative', flex: 1 }}>
                        <input
                          type="number"
                          placeholder={t('maxLabel')}
                          value={maxPrice}
                          onChange={(e) => setMaxPrice(e.target.value)}
                          className="form-control"
                          style={{ height: '40px', fontSize: '0.82rem', padding: '0 8px', textAlign: 'center' }}
                          aria-label={t('maxLabel')}
                        />
                      </div>
                    </div>
                  </div>

                </div>

                {/* Right Side: Product listings */}
                <div>
                  
                  {/* Category Filter Indicator */}
                  {selectedCategory !== 'all' && (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                      <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                        {t('showingCategory')}: <strong style={{ color: 'var(--text-main)' }}>{t(selectedCategory)}</strong>
                      </span>
                    </div>
                  )}

                  {/* Render Section: FEATURED PRODUCTS */}
                  {featuredListings.length > 0 && (
                    <div style={{ marginBottom: '40px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                        <Sparkles size={20} style={{ color: 'var(--color-primary)' }} />
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                          {t('featuredAds')}
                        </h2>
                      </div>

                      <div className="grid-cols-4">
                        {featuredListings.map(ad => (
                          <ProductCard
                            key={ad.id}
                            product={ad}
                            setView={openDetailFrom('home')}
                            setSelectedProductId={setSelectedProductId}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Render Section: RECENT/ALL PRODUCTS */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                      <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--color-secondary)' }} />
                      <h2 style={{ fontSize: '1.25rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        {t('recentAds')}
                      </h2>
                      <span style={{ marginLeft: 'auto', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                        {filteredListings.length} {t('productsListed')}
                      </span>
                    </div>

                    {filteredListings.length === 0 ? (
                      <div className="glass flex-center animate-fade" style={{ borderRadius: 'var(--radius-lg)', padding: '60px 20px', flexDirection: 'column', gap: '16px', background: 'var(--bg-surface)', textAlign: 'center' }}>
                        <Search size={40} style={{ color: 'var(--text-muted)' }} />
                        <h3>{t('noProducts')}</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{t('noProductsHint')}</p>
                        <button onClick={handleResetFilters} className="btn btn-primary" style={{ height: '40px', borderRadius: '20px' }}>
                          {t('clearAllFilters')}
                        </button>
                      </div>
                    ) : (
                      <div className="grid-cols-4">
                        {recentListings.map(ad => (
                          <ProductCard
                            key={ad.id}
                            product={ad}
                            setView={openDetailFrom('home')}
                            setSelectedProductId={setSelectedProductId}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                </div>

              </div>

            </div>

          </div>
        )}

        {/* Render View: SELLER SHOP (shared link — one seller's ads only) */}
        {view === 'shop' && (
          <SellerShop
            sellerId={shopUserId}
            setView={navigate}
            setSelectedProductId={setSelectedProductId}
            openDetail={openDetailFrom('shop')}
          />
        )}

        {/* Render View: PRODUCT DETAIL */}
        {view === 'detail' && (
          <ProductDetail
            productId={selectedProductId}
            setView={navigate}
            setSelectedProductId={setSelectedProductId}
            onBack={() => setView(detailOrigin === 'shop' && shopUserId ? 'shop' : 'home')}
            backLabel={detailOrigin === 'shop' && shopUserId ? t('sellerShop') : t('home')}
            openShop={openShop}
          />
        )}

        {/* Render View: LOGIN/REGISTER */}
        {view === 'login' && (
          <LoginRegister setView={navigate} />
        )}

        {/* Render View: ADMIN ONLY LOGIN */}
        {view === 'admin-login' && (
          <LoginRegister setView={navigate} isAdminPortal={true} />
        )}

        {/* Render View: POST AD */}
        {view === 'post-ad' && (
          <PostAd setView={navigate} />
        )}

        {/* Render View: USER CONSOLE PROFILE / MY ADS / FAVORITES */}
        {view === 'profile' && (
          <UserDashboard initialTab="profile" setView={navigate} setSelectedProductId={setSelectedProductId} openShop={openShop} />
        )}

        {view === 'my-ads' && (
          <UserDashboard initialTab="my-ads" setView={navigate} setSelectedProductId={setSelectedProductId} openShop={openShop} />
        )}

        {view === 'favorites' && (
          <UserDashboard initialTab="favorites" setView={navigate} setSelectedProductId={setSelectedProductId} openShop={openShop} />
        )}

        {/* Render View: ADMIN CONTROL CENTER */}
        {view === 'admin' && (
          <AdminDashboard setView={navigate} setSelectedProductId={setSelectedProductId} openShop={openShop} />
        )}

      </main>

      {/* Styled Footer component */}
      <Footer setView={navigate} />

      {/* Location Selector Popup Modal */}
      {showLocationModal && (
        <div className="ks-modal-backdrop" onClick={() => setShowLocationModal(false)}>
          <div 
            className="ks-modal glass animate-fade" 
            onClick={(e) => e.stopPropagation()}
            style={{ 
              maxWidth: '680px', 
              width: '90%', 
              maxHeight: '85vh', 
              display: 'flex', 
              flexDirection: 'column', 
              borderRadius: 'var(--radius-lg)', 
              background: 'var(--bg-surface)', 
              border: '1px solid var(--border-color)',
              boxShadow: 'var(--shadow-xl)',
              overflow: 'hidden'
            }}
          >
            {/* Header */}
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              padding: '20px 24px', 
              borderBottom: '1px solid var(--border-color)' 
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <MapPin size={20} style={{ color: 'var(--color-primary)' }} />
                <h3 style={{ fontSize: '1.2rem', fontWeight: '800' }}>
                  {language === 'en' ? 'Select Location' : 'ជ្រើសរើសទីតាំង'}
                </h3>
              </div>
              <button 
                onClick={() => setShowLocationModal(false)}
                className="flex-center" 
                style={{ 
                  background: 'var(--bg-surface-hover)', 
                  border: 'none', 
                  width: '32px', 
                  height: '32px', 
                  borderRadius: '50%', 
                  color: 'var(--text-main)', 
                  cursor: 'pointer',
                  transition: 'background 0.2s'
                }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Search filter input */}
            <div style={{ padding: '16px 24px 8px 24px' }}>
              <div style={{ position: 'relative' }}>
                <input 
                  type="text" 
                  placeholder={language === 'en' ? 'Search province...' : 'ស្វែងរកខេត្ត...'}
                  value={locationSearchQuery}
                  onChange={(e) => setLocationSearchQuery(e.target.value)}
                  style={{ 
                    width: '100%', 
                    height: '44px', 
                    paddingLeft: '40px', 
                    paddingRight: '16px',
                    borderRadius: 'var(--radius-md)', 
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-surface-hover)',
                    color: 'var(--text-main)',
                    fontSize: '0.95rem'
                  }}
                />
                <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              </div>
            </div>

            {/* Scrollable list/grid of provinces */}
            <div style={{ 
              flex: 1, 
              overflowY: 'auto', 
              padding: '16px 24px 24px 24px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
              gap: '12px'
            }}>
              {/* Option: All Locations */}
              {(locationSearchQuery === '' || 
                t('allLocations').toLowerCase().includes(locationSearchQuery.toLowerCase()) ||
                'គ្រប់ទីតាំង'.includes(locationSearchQuery)) && (
                <button
                  onClick={() => {
                    setSelectedLocation('all');
                    setShowLocationModal(false);
                    setLocationSearchQuery('');
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-md)',
                    border: selectedLocation === 'all' ? '2px solid var(--color-primary)' : '1px solid var(--border-color)',
                    background: selectedLocation === 'all' ? 'var(--color-primary-glow)' : 'var(--bg-surface)',
                    color: selectedLocation === 'all' ? 'var(--color-primary)' : 'var(--text-main)',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    fontWeight: '700',
                    transition: 'all 0.2s',
                    textAlign: 'left'
                  }}
                >
                  <span>{t('allLocations')}</span>
                  <span style={{ 
                    fontSize: '0.75rem', 
                    background: 'var(--bg-surface-hover)', 
                    padding: '2px 8px', 
                    borderRadius: '10px',
                    color: 'var(--text-muted)'
                  }}>
                    {listings.length}
                  </span>
                </button>
              )}

              {/* Provinces lists */}
              {locations
                .filter(loc => {
                  const q = locationSearchQuery.toLowerCase().normalize('NFC').trim();
                  return loc.nameEn.toLowerCase().normalize('NFC').includes(q) || 
                         loc.nameKh.toLowerCase().normalize('NFC').includes(q);
                })
                .map(loc => {
                  const isSelected = selectedLocation === loc.id;
                  const count = listings.filter(l => l.location === loc.id).length;
                  return (
                    <button
                      key={loc.id}
                      onClick={() => {
                        setSelectedLocation(loc.id);
                        setShowLocationModal(false);
                        setLocationSearchQuery('');
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '12px 16px',
                        borderRadius: 'var(--radius-md)',
                        border: isSelected ? '2px solid var(--color-primary)' : '1px solid var(--border-color)',
                        background: isSelected ? 'var(--color-primary-glow)' : 'var(--bg-surface)',
                        color: isSelected ? 'var(--color-primary)' : 'var(--text-main)',
                        cursor: 'pointer',
                        fontSize: '0.9rem',
                        fontWeight: '700',
                        transition: 'all 0.2s',
                        textAlign: 'left'
                      }}
                    >
                      <span>{language === 'en' ? loc.nameEn : loc.nameKh}</span>
                      <span style={{ 
                        fontSize: '0.75rem', 
                        background: 'var(--bg-surface-hover)', 
                        padding: '2px 8px', 
                        borderRadius: '10px',
                        color: 'var(--text-muted)'
                      }}>
                        {count}
                      </span>
                    </button>
                  );
                })}
            </div>
          </div>
        </div>
      )}

      {/* Global CSS responsive selectors */}
      <style>{`
        @media (max-width: 768px) {
          .main-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

    </div>
  );
}
