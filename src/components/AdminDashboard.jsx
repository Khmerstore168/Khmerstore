import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { locations, categories } from '../data/mockData';
import {
  Users, List, Shield, Eye, Settings, Ban, CheckCircle, Trash2,
  Search, Star, Save, AlertTriangle, TrendingUp, DollarSign
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, BarChart, Bar, Cell 
} from 'recharts';

export default function AdminDashboard({ setView, setSelectedProductId }) {
  const { 
    activeUser, 
    users, 
    listings, 
    settings,
    adminUpdateUserStatus,
    adminDeleteUser,
    adminToggleFeatured,
    adminUpdateSettings,
    deleteListing,
    t,
    language
  } = useContext(AppContext);

  const [activeTab, setActiveTab] = useState('overview');
  
  // Search states
  const [userSearch, setUserSearch] = useState('');
  const [listingSearch, setListingSearch] = useState('');

  // Settings form states
  const [featuredAdPrice, setFeaturedAdPrice] = useState(settings.featuredAdPrice || 5);
  const [announcementEn, setAnnouncementEn] = useState(settings.announcementEn || '');
  const [announcementKh, setAnnouncementKh] = useState(settings.announcementKh || '');
  const [contactAddressEn, setContactAddressEn] = useState(settings.contactAddressEn || 'Phnom Penh, Cambodia');
  const [contactAddressKh, setContactAddressKh] = useState(settings.contactAddressKh || 'ភ្នំពេញ, កម្ពុជា');
  const [contactPhone, setContactPhone] = useState(settings.contactPhone || '+855 (0) 12 345 678');
  const [contactEmail, setContactEmail] = useState(settings.contactEmail || 'support@khmerstore.com');
  const [contactTelegram, setContactTelegram] = useState(settings.contactTelegram || 'khmerstore_official');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Security Gate
  if (!activeUser || activeUser.role !== 'admin') {
    return (
      <div className="container flex-center" style={{ minHeight: 'calc(100vh - 140px)', flexDirection: 'column', gap: '16px' }}>
        <AlertTriangle size={48} style={{ color: 'var(--color-danger)' }} />
        <h2>{t('accessDenied')}</h2>
        <p style={{ color: 'var(--text-muted)' }}>{t('accessDeniedDesc')}</p>
        <button onClick={() => setView('home')} className="btn btn-primary">{t('goHome')}</button>
      </div>
    );
  }

  // Calculate Metrics
  const totalUsers = users.length;
  const totalListings = listings.length;
  const totalViews = listings.reduce((sum, item) => sum + (item.views || 0), 0);
  const featuredCount = listings.filter(l => l.featured).length;

  // Chart 1: User Growth Timeline (grouped by registration date)
  const usersByDate = users.reduce((acc, u) => {
    const dateStr = u.registeredAt || '2026-07-01';
    acc[dateStr] = (acc[dateStr] || 0) + 1;
    return acc;
  }, {});

  const growthChartData = Object.entries(usersByDate)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([date, count]) => {
      // Format readable date
      const d = new Date(date);
      return {
        date: d.toLocaleDateString(language === 'en' ? 'en-US' : 'km-KH', { month: 'short', day: 'numeric' }),
        Users: count
      };
    });

  // Chart 2: Category Distribution
  const categoryChartData = categories.map(cat => {
    const count = listings.filter(l => l.category === cat.id).length;
    return {
      name: language === 'en' ? cat.nameEn : cat.nameKh,
      count
    };
  });

  // Users Filter
  const filteredUsers = users.filter(u => {
    const q = userSearch.toLowerCase().normalize('NFC').trim();
    if (!q) return true;
    
    const locationObj = locations.find(loc => loc.id === u.location);
    const locEn = locationObj ? locationObj.nameEn.toLowerCase().normalize('NFC') : '';
    const locKh = locationObj ? locationObj.nameKh.toLowerCase().normalize('NFC') : '';
    
    return u.name.toLowerCase().normalize('NFC').includes(q) || 
           u.email.toLowerCase().normalize('NFC').includes(q) ||
           locEn.includes(q) ||
           locKh.includes(q);
  });

  // Listings Filter
  const filteredListings = listings.filter(l => {
    const seller = users.find(u => u.id === l.userId);
    const sellerName = seller ? seller.name : 'Unknown';
    
    const q = listingSearch.toLowerCase().normalize('NFC').trim();
    if (!q) return true;

    // Get category translation
    const categoryObj = categories.find(c => c.id === l.category);
    const catEn = categoryObj ? categoryObj.nameEn.toLowerCase().normalize('NFC') : '';
    const catKh = categoryObj ? categoryObj.nameKh.toLowerCase().normalize('NFC') : '';

    // Get location translation
    const locationObj = locations.find(loc => loc.id === l.location);
    const locEn = locationObj ? locationObj.nameEn.toLowerCase().normalize('NFC') : '';
    const locKh = locationObj ? locationObj.nameKh.toLowerCase().normalize('NFC') : '';

    const title = l.title.toLowerCase().normalize('NFC');
    const sellerLower = sellerName.toLowerCase().normalize('NFC');

    return title.includes(q) || 
           sellerLower.includes(q) ||
           catEn.includes(q) ||
           catKh.includes(q) ||
           locEn.includes(q) ||
           locKh.includes(q);
  });

  // Settings Save Handler
  const handleSaveSettings = (e) => {
    e.preventDefault();
    const success = adminUpdateSettings({
      featuredAdPrice: parseFloat(featuredAdPrice),
      announcementEn,
      announcementKh,
      contactAddressEn,
      contactAddressKh,
      contactPhone,
      contactEmail,
      contactTelegram
    });
    if (success) {
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }
  };

  // Actions Wrapper
  const handleToggleUserBlock = (userId, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'blocked' : 'active';
    adminUpdateUserStatus(userId, newStatus);
  };

  const handleDeleteUser = (userId, userName) => {
    if (window.confirm(language === 'en' ? `Are you sure you want to delete user "${userName}" and all their listings?` : `តើអ្នកប្រាកដជាចង់លុបអ្នកប្រើប្រាស់ "${userName}" និងរាល់ការផ្សាយរបស់គាត់មែនទេ?`)) {
      adminDeleteUser(userId);
    }
  };

  const handleToggleFeatured = (listingId) => {
    adminToggleFeatured(listingId);
  };

  const handleListingDelete = (listingId) => {
    if (window.confirm(t('confirmDeleteListing'))) {
      // deleteListing already grants admins permission over any listing.
      deleteListing(listingId);
    }
  };

  const viewListing = (id) => {
    setSelectedProductId(id);
    setView('detail');
  };

  const getCategoryName = (catId) => {
    const cat = categories.find(c => c.id === catId);
    return cat ? (language === 'en' ? cat.nameEn : cat.nameKh) : catId;
  };

  const getLocationName = (locId) => {
    const loc = locations.find(l => l.id === locId);
    return loc ? (language === 'en' ? loc.nameEn : loc.nameKh) : locId;
  };

  // Bar colors
  const COLORS = ['#7c3aed', '#06b6d4', '#10b981', '#f59e0b'];

  return (
    <div className="container animate-fade" style={{ padding: '30px 20px' }}>
      
      {/* Title banner */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Shield size={28} style={{ color: 'var(--color-danger)' }} />
            <span>{t('adminPanelTitle')}</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{t('adminPanelDesc')}</p>
        </div>
      </div>

      {/* Tabs Menu bar */}
      <div style={{ display: 'flex', gap: '10px', borderBottom: '1px solid var(--border-color)', marginBottom: '30px', overflowX: 'auto', paddingBottom: '2px' }}>
        <button 
          onClick={() => setActiveTab('overview')}
          className="btn-ghost"
          style={{ 
            padding: '12px 20px', fontWeight: '700', borderRadius: '0', borderBottom: activeTab === 'overview' ? '3px solid var(--color-primary)' : 'none',
            color: activeTab === 'overview' ? 'var(--color-primary)' : 'var(--text-muted)'
          }}
        >
          {t('overview')}
        </button>

        <button 
          onClick={() => setActiveTab('users')}
          className="btn-ghost"
          style={{ 
            padding: '12px 20px', fontWeight: '700', borderRadius: '0', borderBottom: activeTab === 'users' ? '3px solid var(--color-primary)' : 'none',
            color: activeTab === 'users' ? 'var(--color-primary)' : 'var(--text-muted)'
          }}
        >
          {t('users')} ({totalUsers})
        </button>

        <button 
          onClick={() => setActiveTab('listings')}
          className="btn-ghost"
          style={{ 
            padding: '12px 20px', fontWeight: '700', borderRadius: '0', borderBottom: activeTab === 'listings' ? '3px solid var(--color-primary)' : 'none',
            color: activeTab === 'listings' ? 'var(--color-primary)' : 'var(--text-muted)'
          }}
        >
          {t('listings')} ({totalListings})
        </button>

        <button
          onClick={() => setActiveTab('sales')}
          className="btn-ghost"
          style={{
            padding: '12px 20px', fontWeight: '700', borderRadius: '0', borderBottom: activeTab === 'sales' ? '3px solid var(--color-primary)' : 'none',
            color: activeTab === 'sales' ? 'var(--color-primary)' : 'var(--text-muted)'
          }}
        >
          <DollarSign size={16} style={{ display: 'inline', marginRight: '4px' }} />
          ផ្ទាំងលក់ដាច់
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          className="btn-ghost"
          style={{
            padding: '12px 20px', fontWeight: '700', borderRadius: '0', borderBottom: activeTab === 'settings' ? '3px solid var(--color-primary)' : 'none',
            color: activeTab === 'settings' ? 'var(--color-primary)' : 'var(--text-muted)'
          }}
        >
          {t('platformSettings')}
        </button>
      </div>

      {/* 1. OVERVIEW VIEW */}
      {activeTab === 'overview' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          
          {/* Card Statistics row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
            <div className="glass" style={{ padding: '20px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '16px', background: 'var(--bg-surface)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'var(--color-primary-glow)', color: 'var(--color-primary)' }} className="flex-center">
                <Users size={24} />
              </div>
              <div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t('registeredUsers')}</p>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '800' }}>{totalUsers}</h3>
              </div>
            </div>

            <div className="glass" style={{ padding: '20px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '16px', background: 'var(--bg-surface)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'var(--color-secondary-glow)', color: 'var(--color-secondary)' }} className="flex-center">
                <List size={24} />
              </div>
              <div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t('electronicsListed')}</p>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '800' }}>{totalListings}</h3>
              </div>
            </div>

            <div className="glass" style={{ padding: '20px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '16px', background: 'var(--bg-surface)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'rgba(16,185,129,0.1)', color: 'var(--color-success)' }} className="flex-center">
                <Eye size={24} />
              </div>
              <div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t('totalViews')}</p>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '800' }}>{totalViews}</h3>
              </div>
            </div>

            <div className="glass" style={{ padding: '20px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '16px', background: 'var(--bg-surface)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'rgba(245,158,11,0.1)', color: 'var(--color-warning)' }} className="flex-center">
                <Star size={24} />
              </div>
              <div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t('featuredAds')}</p>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '800' }}>{featuredCount}</h3>
              </div>
            </div>
          </div>

          {/* Recharts Panels */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '24px' }} className="admin-charts-grid">
            
            {/* Chart 1: User sign up growth */}
            <div className="glass" style={{ padding: '24px', borderRadius: 'var(--radius-lg)', background: 'var(--bg-surface)' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <TrendingUp size={16} style={{ color: 'var(--color-primary)' }} />
                {t('userSignupTimeline')}
              </h4>
              <div style={{ width: '100%', height: '260px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={growthChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="userGlow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                    <XAxis dataKey="date" stroke="var(--text-muted)" fontSize={11} tickLine={false} />
                    <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)', color: 'var(--text-main)', borderRadius: 'var(--radius-sm)' }} />
                    <Area type="monotone" dataKey="Users" stroke="var(--color-primary)" strokeWidth={2} fillOpacity={1} fill="url(#userGlow)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 2: Category Distribution */}
            <div className="glass" style={{ padding: '24px', borderRadius: 'var(--radius-lg)', background: 'var(--bg-surface)' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '20px' }}>
                {t('listingsByCategory')}
              </h4>
              <div style={{ width: '100%', height: '260px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categoryChartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                    <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={10} tickLine={false} />
                    <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)', color: 'var(--text-main)', borderRadius: 'var(--radius-sm)' }} />
                    <Bar dataKey="count" fill="var(--color-secondary)" radius={[4, 4, 0, 0]}>
                      {categoryChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* 2. USERS TABLE */}
      {activeTab === 'users' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* User search banner */}
          <div style={{ position: 'relative', width: '320px' }}>
            <input 
              type="text" 
              placeholder={t('searchUser')} 
              value={userSearch} 
              onChange={(e) => setUserSearch(e.target.value)} 
              className="form-control" 
              style={{ paddingLeft: '40px', height: '40px' }}
            />
            <Search size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          </div>

          <div className="custom-table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>{t('userDetails')}</th>
                  <th>{t('email')}</th>
                  <th>{t('phone')}</th>
                  <th>{t('location')}</th>
                  <th>{t('joinedDate')}</th>
                  <th>{t('status')}</th>
                  <th>{t('actions')}</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map(user => (
                  <tr key={user.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))', color: 'white', fontWeight: 'bold' }} className="flex-center">
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>{user.name}</span>
                          {user.role === 'admin' && <span className="badge badge-urgent" style={{ fontSize: '0.55rem', marginLeft: '6px', padding: '2px 4px' }}>Admin</span>}
                        </div>
                      </div>
                    </td>
                    <td>{user.email}</td>
                    <td>{user.phone}</td>
                    <td>{getLocationName(user.location)}</td>
                    <td>{user.registeredAt}</td>
                    <td>
                      <span className={`badge ${user.status === 'active' ? 'badge-new' : 'badge-urgent'}`}>
                        {user.status === 'active' ? t('active') : t('blocked')}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        {user.role !== 'admin' && (
                          <>
                            <button 
                              onClick={() => handleToggleUserBlock(user.id, user.status)}
                              className="btn btn-outline"
                              style={{ 
                                padding: '6px 12px', fontSize: '0.75rem', borderRadius: 'var(--radius-sm)',
                                color: user.status === 'active' ? 'var(--color-danger)' : 'var(--color-success)',
                                borderColor: user.status === 'active' ? 'rgba(239,68,68,0.2)' : 'rgba(16,185,129,0.2)'
                              }}
                            >
                              {user.status === 'active' ? <Ban size={12} style={{ marginRight: '4px' }} /> : <CheckCircle size={12} style={{ marginRight: '4px' }} />}
                              {user.status === 'active' ? t('block') : t('unblock')}
                            </button>

                            <button 
                              onClick={() => handleDeleteUser(user.id, user.name)}
                              className="btn btn-outline"
                              style={{ padding: '6px 8px', borderRadius: 'var(--radius-sm)', color: 'var(--color-danger)', borderColor: 'rgba(239,68,68,0.2)' }}
                              title={t('deleteAccountPosts')}
                            >
                              <Trash2 size={12} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      )}

      {/* 3. LISTINGS TABLE */}
      {activeTab === 'listings' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Listings search banner */}
          <div style={{ position: 'relative', width: '320px' }}>
            <input 
              type="text" 
              placeholder={t('searchListing')} 
              value={listingSearch} 
              onChange={(e) => setListingSearch(e.target.value)} 
              className="form-control" 
              style={{ paddingLeft: '40px', height: '40px' }}
            />
            <Search size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          </div>

          <div className="custom-table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>{t('productDetails')}</th>
                  <th>{t('category')}</th>
                  <th>{t('seller')}</th>
                  <th>{t('price')}</th>
                  <th>{t('views')}</th>
                  <th>{t('featured')}</th>
                  <th>{t('actions')}</th>
                </tr>
              </thead>
              <tbody>
                {filteredListings.map(ad => {
                  const seller = users.find(u => u.id === ad.userId) || { name: 'Deleted User' };
                  return (
                    <tr key={ad.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} onClick={() => viewListing(ad.id)}>
                          <img 
                            src={ad.images && ad.images.length > 0 ? ad.images[0] : '/images/laptop_1.png'} 
                            alt={ad.title} 
                            style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }}
                            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=60&q=80'; }}
                          />
                          <span style={{ fontWeight: '700', color: 'var(--text-main)', maxWidth: '220px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {ad.title}
                          </span>
                        </div>
                      </td>
                      <td>{getCategoryName(ad.category)}</td>
                      <td>{seller.name}</td>
                      <td style={{ fontWeight: 'bold', color: 'var(--color-secondary)' }}>${ad.price.toLocaleString()}</td>
                      <td>{ad.views}</td>
                      <td>
                        <button 
                          onClick={() => handleToggleFeatured(ad.id)}
                          className="btn-ghost flex-center"
                          style={{ color: ad.featured ? 'var(--color-warning)' : 'var(--text-muted)', cursor: 'pointer', padding: '4px' }}
                          title={ad.featured ? t('unpromote') : t('promote')}
                        >
                          <Star size={16} fill={ad.featured ? 'var(--color-warning)' : 'none'} />
                        </button>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button 
                            onClick={() => viewListing(ad.id)}
                            className="btn btn-outline"
                            style={{ padding: '6px', borderRadius: 'var(--radius-sm)' }}
                          >
                            <Eye size={12} />
                          </button>
                          
                          <button 
                            onClick={() => handleListingDelete(ad.id)}
                            className="btn btn-outline"
                            style={{ padding: '6px', borderRadius: 'var(--radius-sm)', color: 'var(--color-danger)', borderColor: 'rgba(239,68,68,0.2)' }}
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

        </div>
      )}

      {/* 4. SALES ANALYTICS */}
      {activeTab === 'sales' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>

          {/* Sales Statistics Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
            <div className="glass" style={{ padding: '20px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '16px', background: 'var(--bg-surface)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'rgba(34, 197, 94, 0.1)', color: 'var(--color-success)' }} className="flex-center">
                <DollarSign size={24} />
              </div>
              <div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>ប្រាក់ចំណូលសរុប</p>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '800' }}>${listings.reduce((sum, l) => sum + l.price, 0).toLocaleString()}</h3>
              </div>
            </div>

            <div className="glass" style={{ padding: '20px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '16px', background: 'var(--bg-surface)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'var(--color-secondary-glow)', color: 'var(--color-secondary)' }} className="flex-center">
                <List size={24} />
              </div>
              <div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>ការផ្សាយលក់សរុប</p>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '800' }}>{listings.length}</h3>
              </div>
            </div>

            <div className="glass" style={{ padding: '20px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '16px', background: 'var(--bg-surface)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'rgba(59, 130, 246, 0.1)', color: 'var(--color-primary)' }} className="flex-center">
                <Star size={24} />
              </div>
              <div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>ការផ្សាយពិសេស</p>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '800' }}>{listings.filter(l => l.featured).length}</h3>
              </div>
            </div>

            <div className="glass" style={{ padding: '20px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '16px', background: 'var(--bg-surface)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'rgba(245, 158, 11, 0.1)', color: 'var(--color-warning)' }} className="flex-center">
                <TrendingUp size={24} />
              </div>
              <div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>ការមើលលក់ដាច់</p>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '800' }}>{listings.reduce((sum, l) => sum + (l.views || 0), 0)}</h3>
              </div>
            </div>
          </div>

          {/* Sales by Category & Top Sellers */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }} className="admin-charts-grid">

            {/* Top Sellers */}
            <div className="glass" style={{ padding: '24px', borderRadius: 'var(--radius-lg)', background: 'var(--bg-surface)' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Users size={16} style={{ color: 'var(--color-primary)' }} />
                អ្នកលក់ដាច់ខ្លួនលេខមួយ
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '300px', overflowY: 'auto' }}>
                {users
                  .map(u => ({ name: u.name, count: listings.filter(l => l.userId === u.id).length, revenue: listings.filter(l => l.userId === u.id).reduce((sum, l) => sum + l.price, 0) }))
                  .sort((a, b) => b.count - a.count)
                  .slice(0, 10)
                  .map((seller, idx) => (
                    <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '10px', borderBottom: '1px solid var(--border-color)' }}>
                      <div>
                        <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>#{idx + 1} {seller.name}</span>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>{seller.count} ការផ្សាយលក់</p>
                      </div>
                      <span style={{ fontWeight: '700', color: 'var(--color-success)' }}>${seller.revenue.toLocaleString()}</span>
                    </div>
                  ))}
              </div>
            </div>

            {/* Revenue by Category */}
            <div className="glass" style={{ padding: '24px', borderRadius: 'var(--radius-lg)', background: 'var(--bg-surface)' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <TrendingUp size={16} style={{ color: 'var(--color-secondary)' }} />
                ប្រាក់ចំណូលតាមប្រភេទ
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '300px', overflowY: 'auto' }}>
                {categories
                  .map(cat => {
                    const catListings = listings.filter(l => l.category === cat.id);
                    return {
                      name: language === 'en' ? cat.nameEn : cat.nameKh,
                      count: catListings.length,
                      revenue: catListings.reduce((sum, l) => sum + l.price, 0)
                    };
                  })
                  .sort((a, b) => b.revenue - a.revenue)
                  .map((cat, idx) => (
                    <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '10px', borderBottom: '1px solid var(--border-color)' }}>
                      <div>
                        <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>{cat.name}</span>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>{cat.count} ធាតុ</p>
                      </div>
                      <span style={{ fontWeight: '700', color: 'var(--color-secondary)' }}>${cat.revenue.toLocaleString()}</span>
                    </div>
                  ))}
              </div>
            </div>

          </div>

        </div>
      )}

      {/* 5. PLATFORM SETTINGS */}
      {activeTab === 'settings' && (
        <div className="glass" style={{ padding: '30px', borderRadius: 'var(--radius-lg)', background: 'var(--bg-surface)', maxWidth: '600px' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Settings size={20} style={{ color: 'var(--color-primary)' }} />
            {t('platformConfigs')}
          </h2>

          {saveSuccess && (
            <div style={{ padding: '10px 14px', borderRadius: 'var(--radius-sm)', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--color-success)', fontSize: '0.85rem', marginBottom: '20px' }}>
              ✓ {t('settingsSaved')}
            </div>
          )}

          <form onSubmit={handleSaveSettings}>
            <div className="form-group">
              <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <DollarSign size={14} />
                {t('featuredPriceLabel')}
              </label>
              <input 
                type="number" 
                value={featuredAdPrice} 
                onChange={(e) => setFeaturedAdPrice(e.target.value)} 
                className="form-control" 
                min={0}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">{t('bannerEn')}</label>
              <textarea 
                value={announcementEn} 
                onChange={(e) => setAnnouncementEn(e.target.value)} 
                className="form-control" 
                rows={3}
                style={{ resize: 'none' }}
              />
            </div>

            <div className="form-group">
              <label className="form-label">{t('bannerKh')}</label>
              <textarea
                value={announcementKh}
                onChange={(e) => setAnnouncementKh(e.target.value)}
                className="form-control khmer-text"
                lang="km"
                rows={3}
                style={{ resize: 'none' }}
              />
            </div>

            <div className="form-group">
              <label className="form-label">{t('contactAddressEnLabel')}</label>
              <input 
                type="text" 
                value={contactAddressEn} 
                onChange={(e) => setContactAddressEn(e.target.value)} 
                className="form-control" 
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">{t('contactAddressKhLabel')}</label>
              <input 
                type="text" 
                value={contactAddressKh} 
                onChange={(e) => setContactAddressKh(e.target.value)} 
                className="form-control khmer-text" 
                lang="km"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">{t('contactPhoneLabel')}</label>
              <input 
                type="text" 
                value={contactPhone} 
                onChange={(e) => setContactPhone(e.target.value)} 
                className="form-control" 
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">{t('contactEmailLabel')}</label>
              <input 
                type="email" 
                value={contactEmail} 
                onChange={(e) => setContactEmail(e.target.value)} 
                className="form-control" 
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">{t('contactTelegramLabel')}</label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', fontSize: '0.9rem' }}>@</span>
                <input 
                  type="text" 
                  value={contactTelegram} 
                  onChange={(e) => setContactTelegram(e.target.value)} 
                  className="form-control" 
                  style={{ paddingLeft: '30px' }}
                  required
                />
              </div>
            </div>

            {saveSuccess && (
              <div style={{ padding: '10px 14px', borderRadius: 'var(--radius-sm)', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--color-success)', fontSize: '0.85rem', marginBottom: '15px' }}>
                ✓ {t('settingsSaved')}
              </div>
            )}

            <button 
              type="submit" 
              className="btn btn-primary glow-primary" 
              style={{ 
                height: '44px', 
                gap: '8px',
                backgroundColor: saveSuccess ? 'var(--color-success)' : 'var(--color-primary)',
                borderColor: saveSuccess ? 'var(--color-success)' : 'var(--color-primary)',
                boxShadow: saveSuccess ? '0 0 12px rgba(16, 185, 129, 0.4)' : 'none',
                transition: 'all 0.3s ease'
              }}
            >
              <Save size={16} />
              <span>{saveSuccess ? (language === 'en' ? 'Saved ✓' : 'រក្សាទុកជោគជ័យ! ✓') : t('saveSettings')}</span>
            </button>
          </form>

        </div>
      )}

      <style>{`
        @media (max-width: 800px) {
          .admin-charts-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

    </div>
  );
}
