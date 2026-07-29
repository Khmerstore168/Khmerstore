import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { locations, conditionKey } from '../data/mockData';
import { ArrowLeft, Phone, Send, MessageSquare, Store, MapPin, Eye, Calendar, Heart, Trash2, X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function ProductDetail({ productId, setView, onBack, backLabel, openShop }) {
  const { 
    listings, 
    users, 
    activeUser, 
    deleteListing, 
    markAsSold,
    toggleFavorite, 
    incrementViews, 
    sendChatMessage, 
    chats, 
    t, 
    language 
  } = useContext(AppContext);

  const [revealPhone, setRevealPhone] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatOpen, setChatOpen] = useState(false);
  const [showManageModal, setShowManageModal] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Fetch listing data
  const product = listings.find(l => l.id === productId);

  useEffect(() => {
    if (product) {
      incrementViews(product.id);
    }
    setActiveImageIndex(0);
  }, [productId]);

  if (!product) {
    return (
      <div className="container" style={{ padding: '60px 20px', textAlign: 'center' }}>
        <h2>{t('productNotFound')}</h2>
        <button onClick={() => setView('home')} className="btn btn-primary" style={{ marginTop: '20px' }}>
          <ArrowLeft size={16} /> {t('goHome')}
        </button>
      </div>
    );
  }

  const seller = users.find(u => u.id === product.userId) || {
    name: 'Unknown Seller',
    registeredAt: 'N/A',
    phone: product.phone
  };

  const sellerAdCount = listings.filter(l => l.userId === product.userId).length;
  const isFavorite = activeUser?.favorites?.includes(product.id) || false;
  const isOwner = activeUser?.id === product.userId;
  const isAdmin = activeUser?.role === 'admin';

  const handleDelete = () => {
    setShowManageModal(true);
  };

  const handleFavorite = async () => {
    if (!activeUser) {
      alert(t('guestAlert'));
      setView('login');
      return;
    }
    await toggleFavorite(product.id);
  };

  const handleSendChat = async (e) => {
    e.preventDefault();
    if (!activeUser) {
      alert(t('guestAlert'));
      setView('login');
      return;
    }
    if (!chatMessage.trim()) return;

    await sendChatMessage(product.id, seller.id, chatMessage);
    setChatMessage('');
  };

  // Filter messages for this specific conversation
  const listingMessages = chats.filter(
    c => c.listingId === product.id && 
    ((c.senderId === activeUser?.id && c.receiverId === seller.id) || 
     (c.senderId === seller.id && c.receiverId === activeUser?.id))
  );

  // Get location name based on language
  const getLocationName = (locId) => {
    const loc = locations.find(l => l.id === locId);
    if (!loc) return locId;
    return language === 'en' ? loc.nameEn : loc.nameKh;
  };

  return (
    <div className="container animate-fade" style={{ padding: '30px 20px' }}>
      
      {/* Back Button & Admin Tools */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <button
          onClick={() => (onBack ? onBack() : setView('home'))}
          className="btn btn-outline"
          style={{ padding: '8px 16px', borderRadius: '20px' }}
        >
          <ArrowLeft size={16} />
          <span>{backLabel || t('home')}</span>
        </button>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={handleFavorite}
            className="btn btn-outline"
            style={{ borderRadius: '20px', color: isFavorite ? '#ef4444' : 'inherit', borderColor: isFavorite ? '#ef4444' : 'var(--border-color)' }}
          >
            <Heart size={16} fill={isFavorite ? '#ef4444' : 'none'} />
            <span>{isFavorite ? t('favorites') : t('save')}</span>
          </button>
          
          {(isOwner || isAdmin) && (
            <button onClick={handleDelete} className="btn btn-danger" style={{ borderRadius: '20px' }}>
              <Trash2 size={16} />
              <span>{t('delete')}</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.8fr) minmax(0, 1.2fr)', gap: '30px' }} className="detail-layout">
        
        {/* Left Side: Images, Desc, Specs */}
        <div>
          
          {/* Main Image Card */}
          <div style={{ marginBottom: '30px' }}>
            <div className="image-gallery-container glass" style={{ overflow: 'hidden', padding: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'var(--bg-surface)', position: 'relative' }}>
              
              {/* Left Navigation Arrow */}
              {product.images && product.images.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveImageIndex(prev => (prev === 0 ? product.images.length - 1 : prev - 1));
                  }}
                  style={{
                    position: 'absolute',
                    left: '20px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'rgba(9, 13, 22, 0.65)',
                    border: 'none',
                    borderRadius: '50%',
                    width: '40px',
                    height: '40px',
                    color: 'white',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 6,
                    transition: 'all 0.2s',
                    boxShadow: 'var(--shadow-md)'
                  }}
                  className="carousel-arrow"
                >
                  <ChevronLeft size={22} />
                </button>
              )}

              <img 
                src={product.images && product.images.length > 0 ? product.images[activeImageIndex] : '/images/laptop_1.png'} 
                alt={product.title} 
                onClick={() => setIsLightboxOpen(true)}
                style={{ width: '100%', maxHeight: '420px', objectFit: 'contain', borderRadius: 'var(--radius-md)', filter: product.sold ? 'grayscale(0.6) opacity(0.8)' : 'none', cursor: 'zoom-in' }}
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=800&q=80';
                }}
              />

              {/* Right Navigation Arrow */}
              {product.images && product.images.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveImageIndex(prev => (prev === product.images.length - 1 ? 0 : prev + 1));
                  }}
                  style={{
                    position: 'absolute',
                    right: '20px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'rgba(9, 13, 22, 0.65)',
                    border: 'none',
                    borderRadius: '50%',
                    width: '40px',
                    height: '40px',
                    color: 'white',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 6,
                    transition: 'all 0.2s',
                    boxShadow: 'var(--shadow-md)'
                  }}
                  className="carousel-arrow"
                >
                  <ChevronRight size={22} />
                </button>
              )}

              {product.sold && (
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.3)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 5 }}>
                  <span style={{ padding: '12px 24px', background: 'linear-gradient(135deg, #ef4444, #b91c1c)', color: 'white', fontWeight: '800', fontSize: '1.2rem', borderRadius: '30px', boxShadow: '0 4px 15px rgba(239, 68, 68, 0.5)' }}>
                    ✓ {language === 'en' ? 'SOLD OUT' : 'លក់ដាច់ហើយ'}
                  </span>
                </div>
              )}
            </div>

            {/* Thumbnail Row */}
            {product.images && product.images.length > 1 && (
              <div style={{ 
                display: 'flex', 
                justifyContent: 'center', 
                gap: '10px', 
                marginTop: '16px', 
                flexWrap: 'wrap',
                paddingBottom: '4px'
              }}>
                {product.images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    style={{
                      padding: 0,
                      border: activeImageIndex === idx ? '2.5px solid var(--color-primary)' : '2px solid var(--border-color)',
                      borderRadius: '8px',
                      background: 'var(--bg-surface)',
                      cursor: 'pointer',
                      overflow: 'hidden',
                      width: '64px',
                      height: '64px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: activeImageIndex === idx ? '0 4px 12px var(--color-primary-glow)' : 'var(--shadow-sm)',
                      transition: 'all 0.2s',
                      transform: activeImageIndex === idx ? 'scale(1.05) translateY(-2px)' : 'none',
                      opacity: activeImageIndex === idx ? 1 : 0.7
                    }}
                  >
                    <img 
                      src={imgUrl} 
                      alt={`${product.title} Thumbnail ${idx + 1}`} 
                      style={{ 
                        width: '100%', 
                        height: '100%', 
                        objectFit: 'cover' 
                      }} 
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info Block */}
          <div className="glass" style={{ borderRadius: 'var(--radius-lg)', padding: '24px', marginBottom: '30px', background: 'var(--bg-surface)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '16px' }}>
              <div>
                <span className="badge badge-new" style={{ marginRight: '8px' }}>
                  {t(conditionKey(product.condition))}
                </span>
                {product.featured && <span className="badge badge-hot" style={{ marginRight: '8px' }}>★ {t('featured')}</span>}
                {product.sold && (
                  <span className="badge" style={{ background: 'linear-gradient(135deg, #ef4444, #b91c1c)', color: 'white', fontWeight: '700', boxShadow: '0 2px 8px rgba(239, 68, 68, 0.4)' }}>
                    ✓ {language === 'en' ? 'SOLD OUT' : 'លក់ដាច់ហើយ'}
                  </span>
                )}
                <h1 style={{ fontSize: '1.6rem', fontWeight: '800', marginTop: '10px', color: 'var(--text-main)', lineHeight: '1.4' }}>
                  {product.title}
                </h1>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--color-secondary)' }}>
                  ${product.price.toLocaleString()}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '20px', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '20px', flexWrap: 'wrap' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={14} /> {getLocationName(product.location)}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Eye size={14} /> {product.views} {t('views')}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={14} /> {new Date(product.createdAt).toLocaleDateString()}</span>
            </div>

            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px', marginBottom: '14px', color: 'var(--text-main)' }}>
              {t('description')}
            </h3>
            <p style={{ color: 'var(--text-main)', fontSize: '0.95rem', lineHeight: '1.7', whiteSpace: 'pre-line', marginBottom: '30px' }}>
              {product.description}
            </p>

            {/* Specifications Section */}
            {product.specs && Object.keys(product.specs).length > 0 && (
              <>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px', marginBottom: '14px', color: 'var(--text-main)' }}>
                  {t('specifications')}
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }} className="specs-grid">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} className="spec-badge">
                      <span style={{ fontSize: '0.72rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.3px' }}>{key}</span>
                      <span style={{ fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-main)', marginTop: '2px' }}>{value}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right Side: Seller Card & Map & Chat */}
        <div>
          
          {/* Seller Card */}
          <div className="glass" style={{ borderRadius: 'var(--radius-lg)', padding: '24px', marginBottom: '30px', background: 'var(--bg-surface)' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '18px', color: 'var(--text-main)' }}>
              {t('sellerInfo')}
            </h3>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))', color: 'white', fontWeight: '800', fontSize: '1.25rem', position: 'relative', overflow: 'hidden' }} className="flex-center">
                <span>{seller.name.charAt(0).toUpperCase()}</span>
                {seller.avatar && (
                  <img 
                    src={seller.avatar} 
                    alt={seller.name} 
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                )}
              </div>
              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--text-main)' }}>{seller.name}</h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {t('joined')}: {seller.registeredAt || 'N/A'}
                </p>
              </div>
            </div>

            {/* Jump into this seller's own storefront (their ads only) */}
            {seller.id && openShop && (
              <button
                onClick={() => openShop(seller.id)}
                className="btn btn-outline"
                style={{
                  width: '100%',
                  height: '42px',
                  gap: '8px',
                  marginBottom: '16px',
                  borderColor: 'var(--color-primary)',
                  color: 'var(--color-primary)'
                }}
              >
                <Store size={16} />
                <span>{t('viewSellerShop')}</span>
                <span
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: '700',
                    padding: '1px 7px',
                    borderRadius: '9999px',
                    background: 'var(--color-primary-glow)'
                  }}
                >
                  {sellerAdCount}
                </span>
              </button>
            )}

            {/* Click to Reveal Phone Number (Khmer24 Style) */}
            <div style={{ marginBottom: '16px' }}>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '6px' }}>{t('phone')}</p>
              {revealPhone ? (
                <a 
                  href={`tel:${product.phone}`} 
                  className="btn btn-secondary glow-secondary" 
                  style={{ width: '100%', height: '45px', gap: '10px', fontSize: '1.1rem', letterSpacing: '0.5px', transition: 'all 0.3s' }}
                  onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
                  onMouseOut={(e) => { e.currentTarget.style.transform = 'none'; }}
                >
                  <Phone size={18} />
                  <span>{product.phone}</span>
                </a>
              ) : (
                <button 
                  onClick={() => setRevealPhone(true)} 
                  className="btn btn-primary" 
                  style={{ width: '100%', height: '45px', gap: '10px', background: 'linear-gradient(135deg, #10b981, #059669)', border: 'none', boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)', transition: 'all 0.3s' }}
                  onMouseOver={(e) => { e.currentTarget.style.boxShadow = '0 6px 20px rgba(16, 185, 129, 0.45)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                  onMouseOut={(e) => { e.currentTarget.style.boxShadow = '0 4px 15px rgba(16, 185, 129, 0.3)'; e.currentTarget.style.transform = 'none'; }}
                >
                  <Phone size={18} />
                  <span>{t('showPhone')}</span>
                </button>
              )}
            </div>

            {/* Telegram Username Contact */}
            {product.telegram && (
              <div style={{ marginBottom: '16px' }}>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '6px' }}>{t('telegram')}</p>
                <a 
                  href={`https://t.me/${product.telegram}`} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="btn btn-outline" 
                  style={{ width: '100%', height: '45px', gap: '10px', borderColor: '#229ed9', color: '#229ed9', transition: 'all 0.3s' }}
                  onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'rgba(34,158,217,0.1)'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(34, 158, 217, 0.15)'; }}
                  onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                  <Send size={18} />
                  <span>@{product.telegram}</span>
                </a>
              </div>
            )}

            {/* Open Direct Chat Button */}
            {!isOwner && (
              <button 
                onClick={() => setChatOpen(!chatOpen)}
                className="btn btn-outline"
                style={{ width: '100%', height: '45px', gap: '10px' }}
              >
                <MessageSquare size={18} style={{ color: 'var(--color-primary)' }} />
                <span>{chatOpen ? t('closeChat') : t('chatWithSeller')}</span>
              </button>
            )}

          </div>

          {/* Interactive Chat drawer */}
          {chatOpen && !isOwner && (
            <div className="glass animate-fade" style={{ borderRadius: 'var(--radius-lg)', padding: '20px', marginBottom: '30px', background: 'var(--bg-surface)', border: '1px solid var(--color-primary-glow)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px', marginBottom: '12px' }}>
                <MessageSquare size={16} style={{ color: 'var(--color-primary)' }} />
                <h4 style={{ fontSize: '0.9rem', fontWeight: '700' }}>{t('chatTitle')}</h4>
              </div>

              {/* Chat Log */}
              <div style={{ height: '180px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px', paddingRight: '4px', marginBottom: '12px', fontSize: '0.85rem' }}>
                {listingMessages.length === 0 ? (
                  <div style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '40px', fontSize: '0.8rem' }}>
                    {t('noMessagesYet')} {seller.name}!
                  </div>
                ) : (
                  listingMessages.map(msg => {
                    const fromMe = msg.senderId === activeUser?.id;
                    return (
                      <div 
                        key={msg.id} 
                        className={fromMe ? 'chat-bubble-me' : 'chat-bubble-them'}
                        style={{ 
                          alignSelf: fromMe ? 'flex-end' : 'flex-start',
                          padding: '10px 14px',
                          maxWidth: '85%',
                          wordBreak: 'break-word'
                        }}
                      >
                        <p>{msg.text}</p>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Input */}
              <form onSubmit={handleSendChat} style={{ display: 'flex', gap: '8px' }}>
                <input 
                  type="text" 
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  placeholder={t('writeMessage')} 
                  className="form-control"
                  style={{ height: '36px', fontSize: '0.85rem', borderRadius: '18px' }}
                  required
                />
                <button type="submit" className="btn btn-primary" style={{ width: '36px', height: '36px', padding: 0, borderRadius: '50%' }}>
                  <Send size={14} />
                </button>
              </form>
            </div>
          )}

          {/* Map Location Mockup Card */}
          <div className="glass" style={{ borderRadius: 'var(--radius-lg)', padding: '24px', background: 'var(--bg-surface)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={16} style={{ color: 'var(--color-secondary)' }} />
              {t('locationMap')}
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '14px' }}>
              {getLocationName(product.location)}, {t('cambodia')}
            </p>

            {/* Stylized Vector SVG Map of Cambodia mockup */}
            <div style={{ width: '100%', height: '160px', borderRadius: 'var(--radius-md)', background: 'var(--bg-main)', position: 'relative', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
              {/* Grid Background lines */}
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.1, backgroundImage: 'radial-gradient(var(--text-muted) 1px, transparent 0)', backgroundSize: '16px 16px' }} />
              
              {/* Cambodia stylized shape */}
              <svg viewBox="0 0 400 300" style={{ width: '100%', height: '100%', opacity: 0.25, fill: 'var(--text-muted)' }}>
                <path d="M 120 180 L 150 150 L 220 120 L 260 130 L 300 150 L 330 180 L 310 230 L 240 250 L 210 270 L 170 250 L 140 220 Z" />
                <path d="M 80 160 L 110 130 L 140 100 L 200 80 L 250 60 L 320 80 L 350 110 L 340 160 L 300 200 L 250 220 L 180 210 L 130 200 Z" opacity="0.4" />
              </svg>

              {/* Glowing Location Ping */}
              <div className="location-ping" style={{ position: 'absolute', left: '48%', top: '45%' }}>
                <div className="ping-ring" />
                <div className="ping-dot" />
              </div>
              <span style={{ position: 'absolute', left: '48%', top: '65%', transform: 'translateX(-50%)', backgroundColor: 'var(--bg-surface)', padding: '4px 8px', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 'bold', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
                📍 {getLocationName(product.location)}
              </span>
            </div>
          </div>

        </div>

      </div>

      {/* Styled Location Ping Animation */}
      <style>{`
        .location-ping {
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .ping-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: var(--color-secondary);
          z-index: 2;
        }
        .ping-ring {
          position: absolute;
          width: 24px;
          height: 24px;
          border: 3px solid var(--color-secondary);
          border-radius: 50%;
          animation: ping-pulse 1.8s infinite ease-out;
          opacity: 0;
          z-index: 1;
        }
        @keyframes ping-pulse {
          0% { transform: scale(0.5); opacity: 0.8; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        @media (max-width: 768px) {
          .detail-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      {/* Custom Manage Listing Modal */}
      {showManageModal && (
        <div className="ks-modal-backdrop" style={{ zIndex: 110 }}>
          <div className="ks-modal" style={{ maxWidth: '400px' }}>
            <div style={{ padding: '20px 22px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: '800', color: 'var(--text-main)' }}>
                {language === 'en' ? 'Manage Listing' : 'ការគ្រប់គ្រងការផ្សាយលក់'}
              </h3>
              <button onClick={() => setShowManageModal(false)} className="btn-ghost flex-center" style={{ width: '32px', height: '32px', borderRadius: '50%' }}>
                <X size={16} />
              </button>
            </div>
            <div style={{ padding: '22px' }}>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '20px' }}>
                {language === 'en' 
                  ? 'Would you like to mark this item as Sold Out, or delete it permanently from the platform?' 
                  : 'តើអ្នកចង់កំណត់ផលិតផលនេះថាជា "លក់ដាច់ហើយ" ឬលុបការផ្សាយលក់នេះចោលជាអចិន្ត្រៃយ៍?'}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <button 
                  onClick={async () => {
                    await markAsSold(product.id);
                    setShowManageModal(false);
                  }}
                  className="btn btn-primary"
                  style={{ width: '100%', height: '42px', gap: '8px' }}
                >
                  <span>{language === 'en' ? '✓ Mark as Sold Out' : '✓ កំណត់ថា "លក់ដាច់ហើយ"'}</span>
                </button>
                <button 
                  onClick={async () => {
                    await deleteListing(product.id);
                    setShowManageModal(false);
                    setView('home');
                  }}
                  className="btn btn-outline"
                  style={{ width: '100%', height: '42px', color: 'var(--color-danger)', borderColor: 'rgba(239,68,68,0.2)' }}
                >
                  <span>{language === 'en' ? '🗑 Delete Permanently' : '🗑 លុបចោលជាអចិន្ត្រៃយ៍'}</span>
                </button>
                <button 
                  onClick={() => setShowManageModal(false)}
                  className="btn btn-outline"
                  style={{ width: '100%', height: '42px' }}
                >
                  <span>{language === 'en' ? 'Cancel' : 'បោះបង់'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full-Screen Lightbox Modal */}
      {isLightboxOpen && (
        <div 
          style={{ 
            position: 'fixed', 
            top: 0, 
            left: 0, 
            right: 0, 
            bottom: 0, 
            backgroundColor: 'rgba(9, 13, 22, 0.95)', 
            backdropFilter: 'blur(8px)',
            zIndex: 2000, 
            display: 'flex', 
            flexDirection: 'column',
            alignItems: 'center', 
            justifyContent: 'center',
            padding: '20px'
          }}
          onClick={() => setIsLightboxOpen(false)}
        >
          {/* Close Button */}
          <button 
            onClick={() => setIsLightboxOpen(false)}
            className="flex-center"
            style={{ 
              position: 'absolute', 
              top: '24px', 
              right: '24px', 
              background: 'rgba(255, 255, 255, 0.1)', 
              border: 'none', 
              borderRadius: '50%', 
              width: '44px', 
              height: '44px', 
              color: 'white', 
              cursor: 'pointer',
              transition: 'background 0.2s',
              zIndex: 2002
            }}
          >
            <X size={24} />
          </button>

          {/* Carousel controls in Lightbox */}
          {product.images && product.images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveImageIndex(prev => (prev === 0 ? product.images.length - 1 : prev - 1));
                }}
                style={{
                  position: 'absolute',
                  left: '30px',
                  background: 'rgba(255, 255, 255, 0.15)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '50px',
                  height: '50px',
                  color: 'white',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 2001,
                  transition: 'background 0.2s'
                }}
              >
                <ChevronLeft size={28} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveImageIndex(prev => (prev === product.images.length - 1 ? 0 : prev + 1));
                }}
                style={{
                  position: 'absolute',
                  right: '30px',
                  background: 'rgba(255, 255, 255, 0.15)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '50px',
                  height: '50px',
                  color: 'white',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 2001,
                  transition: 'background 0.2s'
                }}
              >
                <ChevronRight size={28} />
              </button>
            </>
          )}

          {/* Main full-screen image */}
          <img 
            src={product.images && product.images.length > 0 ? product.images[activeImageIndex] : '/images/laptop_1.png'} 
            alt={product.title} 
            onClick={(e) => e.stopPropagation()}
            style={{ 
              maxWidth: '100%', 
              maxHeight: '85vh', 
              objectFit: 'contain', 
              borderRadius: '8px', 
              boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
            }} 
          />

          {/* Page counter indicator */}
          {product.images && product.images.length > 1 && (
            <div style={{
              marginTop: '16px',
              color: 'rgba(255,255,255,0.7)',
              fontSize: '0.9rem',
              background: 'rgba(0,0,0,0.4)',
              padding: '6px 16px',
              borderRadius: '20px',
              fontWeight: '600'
            }}>
              {activeImageIndex + 1} / {product.images.length}
            </div>
          )}
        </div>
      )}

    </div>
  );
}
