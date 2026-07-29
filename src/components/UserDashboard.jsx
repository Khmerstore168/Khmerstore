import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { locations } from '../data/mockData';
import Select from './Select';
import ShareShopModal from './ShareShopModal';
import { User, List, Heart, Lock, Save, Trash2, Eye, MapPin, Share2, Store, Shield, X, Upload } from 'lucide-react';

export default function UserDashboard({ initialTab = 'profile', setView, setSelectedProductId, openShop }) {
  const {
    activeUser,
    listings,
    updateProfile,
    deleteListing,
    markAsSold,
    toggleFavorite,
    t,
    language
  } = useContext(AppContext);

  const [activeTab, setActiveTab] = useState(initialTab);
  const [showShare, setShowShare] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('phnom_penh');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [avatar, setAvatar] = useState('');
  
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  // Sync edit form with active user values on load/activeUser change
  useEffect(() => {
    if (activeUser) {
      setName(activeUser.name || '');
      setPhone(activeUser.phone || '');
      setLocation(activeUser.location || 'phnom_penh');
      setPassword(activeUser.password || '');
      setAvatar(activeUser.avatar || '');
    } else {
      setView('login');
    }
  }, [activeUser]);

  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      setError(language === 'en' ? 'Image size must be under 2MB' : 'ទំហំរូបភាពត្រូវតែតូចជាង ២MB');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setAvatar(reader.result);
    };
    reader.readAsDataURL(file);
  };

  // Keep tab in sync with parent component's view changes
  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  if (!activeUser) return null;

  // Filter listings
  const myListings = listings.filter(l => l.userId === activeUser.id);
  const myFavorites = listings.filter(l => activeUser.favorites?.includes(l.id));

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!name || !phone) {
      setError(t('fillRequired'));
      return;
    }

    const updateData = { name, phone, location, avatar };
    if (newPassword.trim()) {
      updateData.password = newPassword;
    }

    const res = await updateProfile(updateData);
    if (res.success) {
      setSuccess(t('profileUpdated'));
      setNewPassword('');
      setTimeout(() => setSuccess(''), 3000);
    }
  };

  const handleAdDelete = (e, id) => {
    e.stopPropagation();
    setDeleteTargetId(id);
  };

  const handleUnsave = async (e, id) => {
    e.stopPropagation();
    await toggleFavorite(id);
  };

  const viewAdDetail = (id) => {
    setSelectedProductId(id);
    setView('detail');
  };

  // Translate Location
  const getLocationName = (locId) => {
    const loc = locations.find(l => l.id === locId);
    if (!loc) return locId;
    return language === 'en' ? loc.nameEn : loc.nameKh;
  };

  const locationOptions = locations.map(loc => ({
    value: loc.id,
    label: language === 'en' ? loc.nameEn : loc.nameKh
  }));

  return (
    <div className="container animate-fade" style={{ padding: '30px 20px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '30px' }} className="dashboard-grid">
        
        {/* Left Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* User Brief profile */}
          <div className="glass" style={{ borderRadius: 'var(--radius-lg)', padding: '24px', textAlign: 'center', background: 'var(--bg-surface)' }}>
            <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))', color: 'white', fontWeight: '800', fontSize: '2rem', margin: '0 auto 16px auto', position: 'relative', overflow: 'hidden' }} className="flex-center">
              <span>{activeUser.name.charAt(0).toUpperCase()}</span>
              {activeUser.avatar && (
                <img 
                  src={activeUser.avatar} 
                  alt={activeUser.name} 
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              )}
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '4px' }}>{activeUser.name}</h3>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '12px' }}>{activeUser.email}</p>
            {activeUser.role === 'admin' && (
              <span className="badge badge-urgent" style={{ gap: '4px', fontSize: '0.65rem' }}>
                <Shield size={10} />
                {t('adminPanelAccess')}
              </span>
            )}
          </div>

          {/* Sidebar Menu options */}
          <div className="glass" style={{ borderRadius: 'var(--radius-lg)', padding: '8px', background: 'var(--bg-surface)' }}>
            <button 
              onClick={() => setActiveTab('profile')}
              className="btn-ghost"
              style={{ 
                display: 'flex', width: '100%', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: 'var(--radius-md)', textAlign: 'left', fontSize: '0.9rem', fontWeight: '600',
                backgroundColor: activeTab === 'profile' ? 'var(--color-primary-glow)' : 'transparent',
                color: activeTab === 'profile' ? 'var(--color-primary)' : 'var(--text-muted)'
              }}
            >
              <User size={18} />
              <span>{t('profile')}</span>
            </button>

            <button 
              onClick={() => setActiveTab('my-ads')}
              className="btn-ghost"
              style={{ 
                display: 'flex', width: '100%', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: 'var(--radius-md)', textAlign: 'left', fontSize: '0.9rem', fontWeight: '600',
                backgroundColor: activeTab === 'my-ads' ? 'var(--color-primary-glow)' : 'transparent',
                color: activeTab === 'my-ads' ? 'var(--color-primary)' : 'var(--text-muted)'
              }}
            >
              <List size={18} />
              <span>{t('myAds')} ({myListings.length})</span>
            </button>

            <button 
              onClick={() => setActiveTab('favorites')}
              className="btn-ghost"
              style={{ 
                display: 'flex', width: '100%', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: 'var(--radius-md)', textAlign: 'left', fontSize: '0.9rem', fontWeight: '600',
                backgroundColor: activeTab === 'favorites' ? 'var(--color-primary-glow)' : 'transparent',
                color: activeTab === 'favorites' ? 'var(--color-primary)' : 'var(--text-muted)'
              }}
            >
              <Heart size={18} />
              <span>{t('favorites')} ({myFavorites.length})</span>
            </button>

            <button
              onClick={() => openShop?.(activeUser.id)}
              className="btn-ghost"
              style={{
                display: 'flex', width: '100%', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: 'var(--radius-md)', textAlign: 'left', fontSize: '0.9rem', fontWeight: '600',
                color: 'var(--color-primary)'
              }}
            >
              <Store size={18} />
              <span>{t('myShop')}</span>
            </button>
          </div>

        </div>

        {/* Right Main Content */}
        <div className="glass" style={{ borderRadius: 'var(--radius-lg)', padding: '30px', background: 'var(--bg-surface)', minHeight: '400px' }}>
          
          {/* Subview 1: Edit profile details */}
          {activeTab === 'profile' && (
            <div>
              <h2 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <User size={22} style={{ color: 'var(--color-primary)' }} />
                {t('profileSettings')}
              </h2>

              {error && <div style={{ padding: '10px 14px', borderRadius: 'var(--radius-sm)', backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--color-danger)', fontSize: '0.85rem', marginBottom: '20px' }}>⚠️ {error}</div>}
              {success && <div style={{ padding: '10px 14px', borderRadius: 'var(--radius-sm)', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--color-success)', fontSize: '0.85rem', marginBottom: '20px' }}>✓ {success}</div>}

              <form onSubmit={handleProfileUpdate} style={{ maxWidth: '550px' }}>
                
                {/* Avatar upload/preview row */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '24px' }}>
                  <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))', color: 'white', fontWeight: '800', fontSize: '2rem', position: 'relative', overflow: 'hidden' }} className="flex-center">
                    <span>{name.charAt(0).toUpperCase() || 'U'}</span>
                    {avatar && (
                      <img 
                        src={avatar} 
                        alt="Profile Preview" 
                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                        onError={(e) => { e.target.style.display = 'none'; }}
                      />
                    )}
                  </div>
                  <div>
                    <label className="btn btn-outline" style={{ display: 'inline-flex', cursor: 'pointer', height: '36px', fontSize: '0.8rem', padding: '0 14px', borderRadius: '18px', alignItems: 'center', gap: '6px' }}>
                      <Upload size={14} />
                      <span>{language === 'en' ? 'Upload Avatar' : 'ប្តូររូបភាព Profile'}</span>
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleAvatarUpload} 
                        style={{ display: 'none' }} 
                      />
                    </label>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                      {language === 'en' ? 'PNG, JPG up to 2MB' : 'ប្រភេទ PNG, JPG ត្រឹម ២MB'}
                    </p>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">{t('fullName')} *</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="form-control"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">{t('emailAddress')} ({t('readOnly')})</label>
                  <input
                    type="email"
                    value={activeUser.email}
                    className="form-control"
                    style={{ opacity: 0.6, cursor: 'not-allowed' }}
                    disabled
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }} className="profile-row">
                  <div className="form-group">
                    <label className="form-label">{t('phoneNumber')} *</label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="form-control"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">{t('primaryLocation')} *</label>
                    <Select
                      value={location}
                      onChange={setLocation}
                      options={locationOptions}
                      icon={<MapPin size={14} />}
                      height={45}
                      ariaLabel={t('primaryLocation')}
                    />
                  </div>
                </div>

                <div style={{ height: '1px', background: 'var(--border-color)', margin: '30px 0 20px 0' }} />

                <div className="form-group">
                  <label className="form-label">{t('newPasswordLabel')}</label>
                  <div style={{ position: 'relative' }}>
                    <input 
                      type="password" 
                      value={newPassword} 
                      onChange={(e) => setNewPassword(e.target.value)} 
                      className="form-control" 
                      style={{ paddingLeft: '40px' }}
                      placeholder="••••••••"
                    />
                    <Lock size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary" style={{ gap: '8px', height: '44px' }}>
                  <Save size={16} />
                  <span>{t('updateProfile')}</span>
                </button>
              </form>
            </div>
          )}

          {/* Subview 2: My Ads listings */}
          {activeTab === 'my-ads' && (
            <div>
              <h2 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <List size={22} style={{ color: 'var(--color-primary)' }} />
                {t('myAds')}
              </h2>

              {/* Share-only-my-ads panel: hands the seller a public link to a
                  storefront containing nothing but their own listings. */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '16px',
                  padding: '18px 20px',
                  marginBottom: '24px',
                  borderRadius: 'var(--radius-md)',
                  background: 'linear-gradient(135deg, var(--color-primary-glow), var(--color-secondary-glow))',
                  border: '1px solid var(--border-color)'
                }}
              >
                <div
                  className="flex-center"
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
                    color: 'white',
                    flexShrink: 0
                  }}
                >
                  <Store size={20} />
                </div>

                <div style={{ flex: 1, minWidth: '200px' }}>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '2px' }}>
                    {t('shareMyShop')}
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                    {t('shopShareHint')}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => openShop?.(activeUser.id)}
                    className="btn btn-outline"
                    style={{ height: '40px', fontSize: '0.85rem', borderRadius: '20px' }}
                  >
                    <Eye size={15} />
                    <span>{t('previewShop')}</span>
                  </button>
                  <button
                    onClick={() => setShowShare(true)}
                    className="btn btn-primary"
                    style={{ height: '40px', fontSize: '0.85rem', borderRadius: '20px' }}
                  >
                    <Share2 size={15} />
                    <span>{t('shareShop')}</span>
                  </button>
                </div>
              </div>

              {myListings.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
                  <p>{t('noAdsYet')}</p>
                  <button onClick={() => setView('post-ad')} className="btn btn-primary" style={{ marginTop: '16px' }}>
                    {t('postAdNow')}
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {myListings.map(ad => (
                    <div 
                      key={ad.id} 
                      onClick={() => viewAdDetail(ad.id)}
                      className="glass-card" 
                      style={{ display: 'flex', gap: '16px', cursor: 'pointer', padding: '12px', borderRadius: 'var(--radius-md)', background: 'var(--bg-surface-hover)', alignItems: 'center' }}
                    >
                      <img 
                        src={ad.images && ad.images.length > 0 ? ad.images[0] : '/images/laptop_1.png'} 
                        alt={ad.title} 
                        style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', filter: ad.sold ? 'grayscale(0.8) opacity(0.7)' : 'none' }} 
                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=100&q=80'; }}
                      />
                      
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <h4 style={{ fontSize: '0.95rem', fontWeight: '700', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span>{ad.title}</span>
                          {ad.sold && (
                            <span className="badge" style={{ background: 'linear-gradient(135deg, #ef4444, #b91c1c)', color: 'white', fontSize: '0.65rem', padding: '2px 8px', borderRadius: '10px' }}>
                              {language === 'en' ? 'SOLD' : 'លក់ដាច់'}
                            </span>
                          )}
                        </h4>
                        <p style={{ color: 'var(--color-secondary)', fontWeight: '800', fontSize: '1rem', marginTop: '4px' }}>${ad.price.toLocaleString()}</p>
                        <div style={{ display: 'flex', gap: '14px', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '6px' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '2px' }}><Eye size={12} /> {ad.views}</span>
                          <span>📍 {getLocationName(ad.location)}</span>
                          <span>📅 {new Date(ad.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '10px' }}>
                        <button 
                          onClick={(e) => handleAdDelete(e, ad.id)}
                          className="btn btn-outline"
                          style={{ padding: '8px', color: 'var(--color-danger)', borderColor: 'rgba(239,68,68,0.2)', borderRadius: 'var(--radius-sm)' }}
                          title={t('deleteAd')}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Subview 3: Favorite Listings */}
          {activeTab === 'favorites' && (
            <div>
              <h2 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Heart size={22} style={{ color: 'var(--color-primary)' }} />
                {t('favorites')}
              </h2>

              {myFavorites.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
                  <p>{t('noFavoritesYet')}</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {myFavorites.map(fav => (
                    <div 
                      key={fav.id} 
                      onClick={() => viewAdDetail(fav.id)}
                      className="glass-card" 
                      style={{ display: 'flex', gap: '16px', cursor: 'pointer', padding: '12px', borderRadius: 'var(--radius-md)', background: 'var(--bg-surface-hover)', alignItems: 'center' }}
                    >
                      <img 
                        src={fav.images && fav.images.length > 0 ? fav.images[0] : '/images/laptop_1.png'} 
                        alt={fav.title} 
                        style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} 
                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=100&q=80'; }}
                      />
                      
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <h4 style={{ fontSize: '0.95rem', fontWeight: '700', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: 'var(--text-main)' }}>{fav.title}</h4>
                        <p style={{ color: 'var(--color-secondary)', fontWeight: '800', fontSize: '1rem', marginTop: '4px' }}>${fav.price.toLocaleString()}</p>
                        <div style={{ display: 'flex', gap: '14px', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '6px' }}>
                          <span>📍 {getLocationName(fav.location)}</span>
                          <span>💰 Price: ${fav.price}</span>
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button 
                          onClick={(e) => handleUnsave(e, fav.id)}
                          className="btn btn-outline"
                          style={{ padding: '8px', color: '#ef4444', borderColor: 'rgba(239,68,68,0.2)', borderRadius: 'var(--radius-sm)' }}
                          title={t('removeBookmark')}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .dashboard-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 500px) {
          .profile-row {
            grid-template-columns: 1fr !important;
            gap: 0 !important;
          }
        }
      `}</style>

      {showShare && (
        <ShareShopModal
          userId={activeUser.id}
          userName={activeUser.name}
          onClose={() => setShowShare(false)}
        />
      )}

      {/* Custom Manage Listing Modal */}
      {deleteTargetId && (
        <div className="ks-modal-backdrop" style={{ zIndex: 110 }}>
          <div className="ks-modal" style={{ maxWidth: '400px' }}>
            <div style={{ padding: '20px 22px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: '800', color: 'var(--text-main)' }}>
                {language === 'en' ? 'Manage Listing' : 'ការគ្រប់គ្រងការផ្សាយលក់'}
              </h3>
              <button onClick={() => setDeleteTargetId(null)} className="btn-ghost flex-center" style={{ width: '32px', height: '32px', borderRadius: '50%' }}>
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
                    await markAsSold(deleteTargetId);
                    setDeleteTargetId(null);
                  }}
                  className="btn btn-primary"
                  style={{ width: '100%', height: '42px', gap: '8px' }}
                >
                  <span>{language === 'en' ? '✓ Mark as Sold Out' : '✓ កំណត់ថា "លក់ដាច់ហើយ"'}</span>
                </button>
                <button 
                  onClick={async () => {
                    await deleteListing(deleteTargetId);
                    setDeleteTargetId(null);
                  }}
                  className="btn btn-outline"
                  style={{ width: '100%', height: '42px', color: 'var(--color-danger)', borderColor: 'rgba(239,68,68,0.2)' }}
                >
                  <span>{language === 'en' ? '🗑 Delete Permanently' : '🗑 លុបចោលជាអចិន្ត្រៃយ៍'}</span>
                </button>
                <button 
                  onClick={() => setDeleteTargetId(null)}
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

    </div>
  );
}
