import React, { useContext, useMemo, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { categories, locations } from '../data/mockData';
import ProductCard from './ProductCard';
import Select from './Select';
import ShareShopModal from './ShareShopModal';
import {
  ArrowLeft, Calendar, Eye, MapPin, Package, Phone, Search,
  Send, Share2, ShieldCheck, Store, Tag, AlertTriangle, X
} from 'lucide-react';

/**
 * Public storefront for a single seller.
 *
 * Reached via #/shop/<userId>. Everything on this page is scoped to one
 * seller's listings — a customer opening the shared link never sees the
 * rest of the marketplace unless they explicitly ask for it.
 */
export default function SellerShop({ sellerId, setView, setSelectedProductId, openDetail }) {
  const { users, listings, activeUser, t, language } = useContext(AppContext);

  const [shopSearch, setShopSearch] = useState('');
  const [shopCategory, setShopCategory] = useState('all');
  const [shopCondition, setShopCondition] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [showShare, setShowShare] = useState(false);
  const [revealPhone, setRevealPhone] = useState(false);
  const [showSafetyWarning, setShowSafetyWarning] = useState(true);

  const seller = users.find(u => u.id === sellerId || u.name === sellerId);

  const sellerListings = useMemo(
    () => listings.filter(l => l.userId === (seller ? seller.id : sellerId)),
    [listings, seller, sellerId]
  );

  const visibleListings = useMemo(() => {
    const query = shopSearch.toLowerCase().normalize('NFC').trim();

    const filtered = sellerListings.filter(item => {
      if (shopCategory !== 'all' && item.category !== shopCategory) return false;
      if (
        shopCondition !== 'all' &&
        item.condition.toLowerCase().replace(' ', '') !== shopCondition
      ) {
        return false;
      }
      if (!query) return true;

      const categoryObj = categories.find(c => c.id === item.category);
      const haystack = [
        item.title,
        item.description,
        categoryObj?.nameEn,
        categoryObj?.nameKh,
        item.condition
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .normalize('NFC');

      return haystack.includes(query);
    });

    const sorted = [...filtered];
    switch (sortBy) {
      case 'oldest':
        sorted.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case 'priceLow':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'priceHigh':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'views':
        sorted.sort((a, b) => (b.views || 0) - (a.views || 0));
        break;
      default:
        sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    // Featured ads still float to the top inside the seller's own shop
    return sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [sellerListings, shopSearch, shopCategory, shopCondition, sortBy]);

  // 1. Show loading state if users list has not loaded from database yet
  if (users.length === 0) {
    return (
      <div className="container flex-center" style={{ padding: '100px 20px', flexDirection: 'column', gap: '16px' }}>
        <div className="spinner-loader" />
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          {language === 'en' ? 'Loading seller shop...' : 'កំពុងផ្ទុកព័ត៌មានហាង...'}
        </p>
        <style>{`
          .spinner-loader {
            width: 40px;
            height: 40px;
            border: 4px solid var(--border-color);
            border-top: 4px solid var(--color-primary);
            border-radius: 50%;
            animation: spin 1s linear infinite;
          }
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  // 2. Show error if user list is loaded but this seller ID doesn't exist
  if (!seller) {
    return (
      <div className="container flex-center animate-fade" style={{ minHeight: '60vh', flexDirection: 'column', gap: '16px', textAlign: 'center', padding: '40px 20px' }}>
        <Store size={48} style={{ color: 'var(--text-muted)' }} />
        <h2 style={{ fontSize: '1.4rem', fontWeight: '800' }}>{t('shopNotFound')}</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '420px' }}>
          {t('shopNotFoundDesc')}
        </p>
        <button onClick={() => setView('home')} className="btn btn-primary" style={{ borderRadius: '20px' }}>
          <ArrowLeft size={16} />
          <span>{t('backToMarket')}</span>
        </button>
      </div>
    );
  }

  const localize = (item) => (language === 'en' ? item.nameEn : item.nameKh);

  const getLocationName = (locId) => {
    const loc = locations.find(l => l.id === locId);
    return loc ? localize(loc) : locId;
  };

  // Only offer categories this seller actually sells (cheap enough to
  // recompute on every render, and it must follow the active language)
  const categoryOptions = [
    { value: 'all', label: t('allCategories'), count: sellerListings.length },
    ...categories
      .filter(cat => sellerListings.some(l => l.category === cat.id))
      .map(cat => ({
        value: cat.id,
        label: localize(cat),
        count: sellerListings.filter(l => l.category === cat.id).length
      }))
  ];

  const conditionOptions = [
    { value: 'all', label: t('anyCondition') },
    { value: 'new', label: t('new') },
    { value: 'likenew', label: t('likeNew') },
    { value: 'used', label: t('used') }
  ];

  const sortOptions = [
    { value: 'newest', label: t('sortNewest') },
    { value: 'oldest', label: t('sortOldest') },
    { value: 'priceLow', label: t('sortPriceLow') },
    { value: 'priceHigh', label: t('sortPriceHigh') },
    { value: 'views', label: t('sortMostViewed') }
  ];

  const isOwner = activeUser?.id === seller.id;
  const totalViews = sellerListings.reduce((sum, l) => sum + (l.views || 0), 0);
  const contactPhone = seller.phone || sellerListings[0]?.phone;
  const telegramHandle = sellerListings.find(l => l.telegram)?.telegram;

  const stats = [
    { icon: <Package size={16} />, label: t('adsInShop'), value: sellerListings.length },
    { icon: <Eye size={16} />, label: t('totalViews'), value: totalViews.toLocaleString() },
    { icon: <MapPin size={16} />, label: t('location'), value: getLocationName(seller.location) },
    { icon: <Calendar size={16} />, label: t('joined'), value: seller.registeredAt || '—' }
  ];

  return (
    <div className="container animate-fade" style={{ padding: '24px 20px 40px 20px' }}>

      {/* Back to the full marketplace — customers arriving from a shared link
          start here, so this is an opt-in, not the default. */}
      <button
        onClick={() => setView('home')}
        className="btn btn-ghost"
        style={{ marginBottom: '18px', padding: '6px 12px', borderRadius: '20px', fontSize: '0.85rem' }}
      >
        <ArrowLeft size={15} />
        <span>{t('browseMarketplace')}</span>
      </button>

      {showSafetyWarning && (
        <div 
          className="glass animate-fade" 
          style={{ 
            padding: '20px', 
            borderRadius: 'var(--radius-lg)', 
            borderLeft: '4px solid var(--color-danger)', 
            backgroundColor: 'rgba(239, 68, 68, 0.08)', 
            boxShadow: 'var(--shadow-md), 0 0 10px rgba(239, 68, 68, 0.1)',
            marginBottom: '24px', 
            position: 'relative',
            display: 'flex',
            gap: '16px',
            alignItems: 'flex-start'
          }}
        >
          <div style={{ color: 'var(--color-danger)', flexShrink: 0, marginTop: '2px' }}>
            <AlertTriangle size={24} />
          </div>
          <div style={{ flex: 1, paddingRight: '24px' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '6px' }}>
              {t('safetyAlertTitle')}
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.6', margin: 0 }}>
              {t('safetyAlertDesc')}
            </p>
          </div>
          <button 
            onClick={() => setShowSafetyWarning(false)} 
            style={{ 
              position: 'absolute', 
              top: '16px', 
              right: '16px', 
              background: 'none', 
              border: 'none', 
              color: 'var(--text-muted)', 
              cursor: 'pointer',
              display: 'flex',
              padding: 0
            }}
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* ---------------------------------------------------------------- */}
      {/* Shop header                                                       */}
      {/* ---------------------------------------------------------------- */}
      <div className="shop-cover" style={{ padding: '30px', marginBottom: '24px', borderRadius: 'var(--radius-lg)', boxShadow: '0 8px 30px var(--color-primary-glow)' }}>
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '20px' }}>

          <div
            className="flex-center"
            style={{
              width: '84px',
              height: '84px',
              borderRadius: '24px',
              background: 'rgba(255,255,255,0.18)',
              border: '2px solid rgba(255,255,255,0.4)',
              color: 'white',
              fontSize: '2.1rem',
              fontWeight: '800',
              flexShrink: 0,
              backdropFilter: 'blur(6px)',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <span>{seller.name.charAt(0).toUpperCase()}</span>
            {seller.avatar && (
              <img 
                src={seller.avatar} 
                alt={seller.name} 
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', borderRadius: '24px' }}
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            )}
          </div>

          <div style={{ flex: 1, minWidth: '220px', color: 'white' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  fontSize: '0.68rem',
                  fontWeight: '700',
                  padding: '3px 10px',
                  borderRadius: '9999px',
                  background: 'rgba(255,255,255,0.22)'
                }}
              >
                <Store size={11} />
                {t('sellerShop')}
              </span>
              {seller.role === 'admin' && (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    fontSize: '0.68rem',
                    fontWeight: '700',
                    padding: '3px 10px',
                    borderRadius: '9999px',
                    background: 'rgba(255,255,255,0.22)'
                  }}
                >
                  <ShieldCheck size={11} />
                  KhmerStore
                </span>
              )}
            </div>

            <h1 style={{ fontSize: '1.85rem', fontWeight: '800', lineHeight: '1.3', marginBottom: '4px' }}>
              {seller.name}
            </h1>
            <p style={{ fontSize: '0.85rem', opacity: 0.85 }}>
              {sellerListings.length} {t('productsListed')} · {getLocationName(seller.location)}
            </p>
          </div>

          {/* Owner sees the share control; visitors see contact shortcuts */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', minWidth: '190px' }}>
            {isOwner ? (
              <button
                onClick={() => setShowShare(true)}
                className="btn"
                style={{ 
                  background: 'rgba(15, 23, 42, 0.75)', 
                  color: '#ffffff', 
                  height: '44px', 
                  fontWeight: '700', 
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  boxShadow: '0 4px 15px rgba(0, 0, 0, 0.25)', 
                  transition: 'all 0.3s' 
                }}
                onMouseOver={(e) => { 
                  e.currentTarget.style.transform = 'translateY(-2px)'; 
                  e.currentTarget.style.backgroundColor = 'rgba(15, 23, 42, 0.9)'; 
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(124, 58, 237, 0.4)'; 
                }}
                onMouseOut={(e) => { 
                  e.currentTarget.style.transform = 'none'; 
                  e.currentTarget.style.backgroundColor = 'rgba(15, 23, 42, 0.75)'; 
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.25)'; 
                }}
              >
                <Share2 size={16} />
                <span>{t('shareMyShop')}</span>
              </button>
            ) : (
              <>
                {contactPhone && (
                  revealPhone ? (
                    <a
                      href={`tel:${contactPhone}`}
                      className="btn"
                      style={{ background: 'white', color: 'var(--color-primary)', height: '44px', fontWeight: '700', fontFamily: 'var(--font-latin)', transition: 'all 0.3s' }}
                      onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(255,255,255,0.35)'; }}
                      onMouseOut={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
                    >
                      <Phone size={16} />
                      <span>{contactPhone}</span>
                    </a>
                  ) : (
                    <button
                      onClick={() => setRevealPhone(true)}
                      className="btn"
                      style={{ background: 'white', color: 'var(--color-primary)', height: '44px', fontWeight: '700', transition: 'all 0.3s' }}
                      onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(255,255,255,0.35)'; }}
                      onMouseOut={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
                    >
                      <Phone size={16} />
                      <span>{t('showPhone')}</span>
                    </button>
                  )
                )}
                {telegramHandle && (
                  <a
                    href={`https://t.me/${telegramHandle}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn"
                    style={{ background: 'rgba(255,255,255,0.2)', color: 'white', height: '44px', border: '1px solid rgba(255,255,255,0.45)', transition: 'all 0.3s' }}
                    onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.25)'; }}
                    onMouseOut={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.25)'; }}
                  >
                    <Send size={16} />
                    <span>{t('telegram')}</span>
                  </a>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Stat strip */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
          gap: '14px',
          marginBottom: '24px'
        }}
      >
        {stats.map(stat => (
          <div
            key={stat.label}
            className="glass"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '14px 16px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-surface)',
              transition: 'all 0.3s'
            }}
            onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.borderColor = 'var(--color-primary)'; }}
            onMouseOut={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.borderColor = 'var(--border-color)'; }}
          >
            <div
              className="flex-center"
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'var(--color-primary-glow)',
                color: 'var(--color-primary)',
                flexShrink: 0
              }}
            >
              {stat.icon}
            </div>
            <div style={{ minWidth: 0 }}>
              <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.4px' }}>
                {stat.label}
              </p>
              <p style={{ fontSize: '1rem', fontWeight: '800', color: 'var(--text-main)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {stat.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* In-shop toolbar — every control is scoped to this seller only      */}
      {/* ---------------------------------------------------------------- */}
      <div
        className="glass shop-toolbar"
        style={{ padding: '18px', borderRadius: 'var(--radius-lg)', marginBottom: '26px', background: 'var(--bg-surface)' }}
      >
        <div>
          <label className="form-label">{t('searchInShop').replace('...', '')}</label>
          <div style={{ position: 'relative' }}>
            <input
              type="text"
              value={shopSearch}
              onChange={(e) => setShopSearch(e.target.value)}
              placeholder={t('searchInShop')}
              className="form-control"
              style={{ height: '40px', paddingLeft: '38px', fontSize: '0.9rem' }}
            />
            <Search size={16} style={{ position: 'absolute', left: '13px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          </div>
        </div>

        <div>
          <label className="form-label">{t('category')}</label>
          <Select
            value={shopCategory}
            onChange={setShopCategory}
            options={categoryOptions}
            icon={<Tag size={14} />}
            ariaLabel={t('category')}
          />
        </div>

        <div>
          <label className="form-label">{t('condition')}</label>
          <Select
            value={shopCondition}
            onChange={setShopCondition}
            options={conditionOptions}
            ariaLabel={t('condition')}
          />
        </div>

        <div>
          <label className="form-label">{t('sortBy')}</label>
          <Select
            value={sortBy}
            onChange={setSortBy}
            options={sortOptions}
            ariaLabel={t('sortBy')}
          />
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* Listings grid                                                     */}
      {/* ---------------------------------------------------------------- */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '18px' }}>
        <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--color-secondary)' }} />
        <h2 style={{ fontSize: '1.15rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          {t('adsInShop')}
        </h2>
        <span style={{ marginLeft: 'auto', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          {visibleListings.length} {t('productsListed')}
        </span>
      </div>

      {visibleListings.length === 0 ? (
        <div
          className="glass flex-center"
          style={{
            borderRadius: 'var(--radius-lg)',
            padding: '60px 20px',
            flexDirection: 'column',
            gap: '14px',
            background: 'var(--bg-surface)',
            textAlign: 'center'
          }}
        >
          <Store size={38} style={{ color: 'var(--text-muted)' }} />
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '420px' }}>
            {sellerListings.length === 0 ? t('noShopAds') : t('noShopAdsFiltered')}
          </p>
          {isOwner && sellerListings.length === 0 && (
            <button onClick={() => setView('post-ad')} className="btn btn-primary" style={{ borderRadius: '20px' }}>
              {t('postAdNow')}
            </button>
          )}
        </div>
      ) : (
        <div className="grid-cols-4">
          {visibleListings.map(ad => (
            <ProductCard
              key={ad.id}
              product={ad}
              setView={openDetail}
              setSelectedProductId={setSelectedProductId}
            />
          ))}
        </div>
      )}

      {/* Shop footer */}
      <div
        style={{
          marginTop: '40px',
          paddingTop: '20px',
          borderTop: '1px solid var(--border-color)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          fontSize: '0.82rem',
          color: 'var(--text-muted)'
        }}
      >
        <span>
          {t('poweredBy')} <strong className="gradient-text">KhmerStore</strong>
        </span>
        <button
          onClick={() => setView('home')}
          className="btn btn-outline"
          style={{ height: '36px', fontSize: '0.82rem', borderRadius: '18px' }}
        >
          {t('browseMarketplace')}
        </button>
      </div>

      {showShare && (
        <ShareShopModal
          userId={seller.id}
          userName={seller.name}
          onClose={() => setShowShare(false)}
        />
      )}
    </div>
  );
}
