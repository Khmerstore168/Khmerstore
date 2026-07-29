import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { locations, conditionKey } from '../data/mockData';
import { Heart, MapPin, Eye, Calendar, Laptop, Monitor, Tv, Keyboard, Smartphone, Car, Bike, Home, Sofa, Shirt } from 'lucide-react';

export default function ProductCard({ product, setView, setSelectedProductId }) {
  const { toggleFavorite, activeUser, t, language } = useContext(AppContext);

  // Map category ids to lucide icons
  const getCategoryIcon = (catId) => {
    switch (catId) {
      case 'laptop': return <Laptop size={14} />;
      case 'desktop': return <Monitor size={14} />;
      case 'monitor': return <Tv size={14} />;
      case 'phone_tablet': return <Smartphone size={14} />;
      case 'car': return <Car size={14} />;
      case 'motorcycle': return <Bike size={14} />;
      case 'real_estate': return <Home size={14} />;
      case 'furniture': return <Sofa size={14} />;
      case 'fashion': return <Shirt size={14} />;
      case 'accessories': return <Keyboard size={14} />;
      default: return <Laptop size={14} />;
    }
  };

  const isFavorite = activeUser?.favorites?.includes(product.id) || false;

  const handleCardClick = () => {
    setSelectedProductId(product.id);
    setView('detail');
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    if (!activeUser) {
      alert(t('guestAlert'));
      setView('login');
      return;
    }
    toggleFavorite(product.id);
  };

  // Get location name based on language
  const getLocationName = (locId) => {
    const loc = locations.find(l => l.id === locId);
    if (!loc) return locId;
    return language === 'en' ? loc.nameEn : loc.nameKh;
  };

  // Format date to local readable format
  const formatTime = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString(language === 'en' ? 'en-US' : 'km-KH', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Format category name
  const getCategoryName = (catId) => {
    return t(catId);
  };

  return (
    <div 
      onClick={handleCardClick}
      className="glass-card animate-fade" 
      style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', height: '100%', position: 'relative', overflow: 'hidden' }}
    >
      
      {/* Featured Badge */}
      {product.featured && (
        <span 
          className="badge badge-hot pulse-glow-effect"
          style={{ position: 'absolute', top: '12px', left: '12px', zIndex: 10, padding: '5px 12px', fontSize: '0.65rem', border: '1px solid rgba(253, 224, 71, 0.4)', borderRadius: '20px' }}
        >
          ★ {t('featured')}
        </span>
      )}

      {/* Favorite Heart Button */}
      <button 
        onClick={handleFavoriteClick}
        className="flex-center"
        style={{ 
          position: 'absolute', 
          top: '12px', 
          right: '12px', 
          zIndex: 10, 
          width: '32px', 
          height: '32px', 
          borderRadius: '50%', 
          backgroundColor: isFavorite ? 'rgba(239, 68, 68, 0.15)' : 'rgba(0,0,0,0.3)', 
          backdropFilter: 'blur(4px)',
          color: isFavorite ? '#ef4444' : '#ffffff', 
          cursor: 'pointer',
          border: 'none',
          transition: 'all var(--transition-fast)'
        }}
      >
        <Heart size={16} fill={isFavorite ? '#ef4444' : 'none'} />
      </button>

      {/* Product Image Container */}
      <div style={{ width: '100%', height: '180px', overflow: 'hidden', borderTopLeftRadius: 'var(--radius-md)', borderTopRightRadius: 'var(--radius-md)', background: 'var(--bg-surface-hover)', position: 'relative' }}>
        <img 
          src={product.images && product.images.length > 0 ? product.images[0] : '/images/laptop_1.png'} 
          alt={product.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform var(--transition-normal)', filter: product.sold ? 'grayscale(0.8) opacity(0.5)' : 'none' }}
          className="product-card-img"
          onError={(e) => {
            e.target.onerror = null;
            // Draw visual gradient if image fails
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'flex';
          }}
        />
        {product.sold && (
          <div 
            style={{ 
              position: 'absolute', 
              top: 0, 
              left: 0, 
              right: 0, 
              bottom: 0, 
              backgroundColor: 'rgba(0,0,0,0.35)', 
              display: 'flex', 
              justifyContent: 'center', 
              alignItems: 'center', 
              zIndex: 5 
            }}
          >
            <span 
              style={{ 
                padding: '8px 20px', 
                background: 'rgba(239, 68, 68, 0.1)', 
                backdropFilter: 'blur(8px)',
                color: '#ef4444', 
                fontWeight: '800', 
                fontSize: '0.8rem', 
                borderRadius: 'var(--radius-sm)', 
                boxShadow: '0 4px 15px rgba(239, 68, 68, 0.25)',
                transform: 'rotate(-5deg)',
                letterSpacing: '0.5px',
                border: '2px solid #ef4444',
                textTransform: 'uppercase'
              }}
            >
              ✓ {language === 'en' ? 'SOLD OUT' : 'លក់ដាច់ហើយ'}
            </span>
          </div>
        )}
        {/* Fallback visual indicator */}
        <div 
          className="flex-center" 
          style={{ 
            display: 'none', 
            position: 'absolute', 
            top: 0, 
            left: 0, 
            width: '100%', 
            height: '100%', 
            background: 'linear-gradient(135deg, var(--color-primary-glow), var(--color-secondary-glow))',
            flexDirection: 'column',
            gap: '10px'
          }}
        >
          {getCategoryIcon(product.category)}
          <span style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>{getCategoryName(product.category)}</span>
        </div>
      </div>

      {/* Product Content info */}
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, padding: '16px 0 0 0' }}>
        
        {/* Category Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-primary)', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '8px' }}>
          {getCategoryIcon(product.category)}
          <span>{getCategoryName(product.category)}</span>
          <span style={{ width: '3px', height: '3px', borderRadius: '50%', backgroundColor: 'var(--text-muted)' }} />
          <span style={{ color: 'var(--text-muted)' }}>{t(conditionKey(product.condition))}</span>
        </div>

        {/* Title */}
        <h3 style={{ fontSize: '0.95rem', fontWeight: '700', color: 'var(--text-main)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', height: '42px', lineHeight: '1.4', marginBottom: '12px' }}>
          {product.title}
        </h3>

        {/* Bottom Area: Price & stats */}
        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          
          {/* Price */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--color-secondary)' }}>
              ${product.price.toLocaleString()}
            </span>
          </div>

          {/* Divider */}
          <div style={{ height: '1px', background: 'var(--border-color)' }} />

          {/* Location & date footer */}
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.72rem', flexWrap: 'wrap', gap: '6px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'var(--bg-surface-hover)', padding: '2px 8px', borderRadius: '10px' }}>
              <MapPin size={11} style={{ color: 'var(--color-primary)' }} />
              <span style={{ fontWeight: '500' }}>{getLocationName(product.location)}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '2px', background: 'var(--bg-surface-hover)', padding: '2px 8px', borderRadius: '10px' }}>
                <Eye size={11} style={{ color: 'var(--color-secondary)' }} /> {product.views}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '2px', background: 'var(--bg-surface-hover)', padding: '2px 8px', borderRadius: '10px' }}>
                <Calendar size={11} /> {formatTime(product.createdAt)}
              </span>
            </div>
          </div>

        </div>

      </div>

      <style>{`
        .glass-card:hover .product-card-img {
          transform: scale(1.05);
        }
      `}</style>

    </div>
  );
}
