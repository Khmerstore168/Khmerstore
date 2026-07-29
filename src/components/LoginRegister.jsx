import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { locations } from '../data/mockData';
import Select from './Select';
import { Mail, Lock, User, Phone, MapPin, Eye, EyeOff, CheckCircle, AlertCircle } from 'lucide-react';

export default function LoginRegister({ setView, isAdminPortal = false }) {
  const { login, register, t, language } = useContext(AppContext);

  const locationOptions = locations.map(loc => ({
    value: loc.id,
    label: language === 'en' ? loc.nameEn : loc.nameKh
  }));
  
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  
  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('phnom_penh');
  
  // Status feedback states
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!email || !password) {
      setError(t('fillRequired'));
      return;
    }

    const res = await login(email, password, isAdminPortal);
    if (res.success) {
      setSuccess(t('loginSuccess'));
      setTimeout(() => {
        setView(isAdminPortal ? 'admin' : 'home');
      }, 1000);
    } else {
      setError(t(res.errorKey));
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!name || !email || !password || !phone || !location) {
      setError(t('fillRequired'));
      return;
    }

    if (password !== confirmPassword) {
      setError(t('passwordMismatch'));
      return;
    }

    const res = await register(name, email, password, phone, location);
    if (res.success) {
      setSuccess(t('registerSuccess'));
      setTimeout(() => {
        setView('home');
      }, 800);
    } else {
      setError(t(res.errorKey));
    }
  };

  const handleQuickLogin = async (quickEmail, quickPassword) => {
    setEmail(quickEmail);
    setPassword(quickPassword);
    
    const res = await login(quickEmail, quickPassword, isAdminPortal);
    if (res.success) {
      setSuccess(t('loginSuccess'));
      setTimeout(() => {
        setView(isAdminPortal ? 'admin' : 'home');
      }, 800);
    } else {
      setError(t(res.errorKey));
    }
  };

  return (
    <div className="flex-center" style={{ minHeight: 'calc(100vh - 140px)', padding: '40px 20px' }}>
      <div className="glass animate-fade" style={{ width: '100%', maxWidth: '480px', borderRadius: 'var(--radius-lg)', padding: '40px 30px', boxShadow: 'var(--shadow-xl)' }}>
        
        {/* Toggle Header */}
        {!isAdminPortal ? (
          <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', marginBottom: '30px' }}>
            <button 
              onClick={() => { setIsLogin(true); setError(''); setSuccess(''); }}
              style={{ flex: 1, padding: '12px', fontSize: '1.1rem', fontWeight: '700', color: isLogin ? 'var(--color-primary)' : 'var(--text-muted)', borderBottom: isLogin ? '3px solid var(--color-primary)' : 'none', cursor: 'pointer', transition: 'all var(--transition-fast)' }}
            >
              {t('login')}
            </button>
            <button 
              onClick={() => { setIsLogin(false); setError(''); setSuccess(''); }}
              style={{ flex: 1, padding: '12px', fontSize: '1.1rem', fontWeight: '700', color: !isLogin ? 'var(--color-primary)' : 'var(--text-muted)', borderBottom: !isLogin ? '3px solid var(--color-primary)' : 'none', cursor: 'pointer', transition: 'all var(--transition-fast)' }}
            >
              {t('register')}
            </button>
          </div>
        ) : (
          <div style={{ borderBottom: '1px solid var(--border-color)', marginBottom: '30px', paddingBottom: '12px', textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.35rem', fontWeight: '800', color: 'var(--color-danger)', letterSpacing: '-0.3px' }}>
              🔐 {language === 'en' ? 'Admin Login Portal' : 'ច្រកចូលអ្នកគ្រប់គ្រង (Admin)'}
            </h2>
          </div>
        )}

        {/* Feedback Messages */}
        {error && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px', borderRadius: 'var(--radius-sm)', backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--color-danger)', fontSize: '0.85rem', marginBottom: '20px' }}>
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px', borderRadius: 'var(--radius-sm)', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--color-success)', fontSize: '0.85rem', marginBottom: '20px' }}>
            <CheckCircle size={18} />
            <span>{success}</span>
          </div>
        )}

        {/* Login Form */}
        {isLogin ? (
          <form onSubmit={handleLoginSubmit}>
            <div className="form-group">
              <label className="form-label">{t('emailAddress')} *</label>
              <div style={{ position: 'relative' }}>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-control" 
                  style={{ paddingLeft: '40px' }} 
                  placeholder="yourname@example.com"
                  required
                />
                <Mail size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">{t('passwordLabel')} *</label>
              <div style={{ position: 'relative' }}>
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-control" 
                  style={{ paddingLeft: '40px', paddingRight: '40px' }} 
                  placeholder="••••••••"
                  required
                />
                <Lock size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', cursor: 'pointer' }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary glow-primary" style={{ width: '100%', height: '48px', marginTop: '10px' }}>
              {t('login')}
            </button>
          </form>
        ) : (
          /* Registration Form */
          <form onSubmit={handleRegisterSubmit}>
            <div className="form-group">
              <label className="form-label">{t('fullName')} *</label>
              <div style={{ position: 'relative' }}>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="form-control" 
                  style={{ paddingLeft: '40px' }} 
                  placeholder="e.g. Chan Dara"
                  required
                />
                <User size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">{t('emailAddress')} *</label>
              <div style={{ position: 'relative' }}>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-control" 
                  style={{ paddingLeft: '40px' }} 
                  placeholder="name@example.com"
                  required
                />
                <Mail size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              </div>
            </div>

            <div className="form-group" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', margin: 0 }}>
              <div>
                <label className="form-label">{t('phone')} *</label>
                <div style={{ position: 'relative', marginBottom: '24px' }}>
                  <input 
                    type="text" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="form-control" 
                    style={{ paddingLeft: '40px' }} 
                    placeholder="099 888 777"
                    required
                  />
                  <Phone size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                </div>
              </div>

              <div>
                <label className="form-label">{t('location')} *</label>
                <div style={{ marginBottom: '24px' }}>
                  <Select
                    value={location}
                    onChange={setLocation}
                    options={locationOptions}
                    icon={<MapPin size={15} />}
                    height={45}
                    ariaLabel={t('location')}
                  />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">{t('passwordLabel')} *</label>
              <div style={{ position: 'relative' }}>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-control" 
                  style={{ paddingLeft: '40px' }}
                  placeholder={t('minChars')}
                  required
                />
                <Lock size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">{t('confirmPassword')} *</label>
              <div style={{ position: 'relative' }}>
                <input 
                  type="password" 
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="form-control" 
                  style={{ paddingLeft: '40px' }}
                  placeholder={t('verifyPassword')}
                  required
                />
                <Lock size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              </div>
            </div>

            <button type="submit" className="btn btn-secondary glow-secondary" style={{ width: '100%', height: '48px', marginTop: '10px' }}>
              {t('register')}
            </button>
          </form>
        )}

      </div>
    </div>
  );
}
