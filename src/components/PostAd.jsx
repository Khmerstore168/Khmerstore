import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { locations, categories } from '../data/mockData';
import Select from './Select';
import { Upload, X, Plus, Trash, ArrowLeft, CheckCircle, MapPin, Tag } from 'lucide-react';

export default function PostAd({ setView }) {
  const { activeUser, addListing, t, language } = useContext(AppContext);

  // Form fields state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('laptop');
  const [price, setPrice] = useState('');
  const [condition, setCondition] = useState('New');
  const [location, setLocation] = useState('phnom_penh');
  const [phone, setPhone] = useState('');
  const [telegram, setTelegram] = useState('');
  const [description, setDescription] = useState('');
  
  // Custom specifications state (Key-Value)
  const [specs, setSpecs] = useState([{ key: '', value: '' }]);
  
  // Image files base64 state
  const [images, setImages] = useState([]);
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Autofill phone number from active user details
  useEffect(() => {
    if (activeUser) {
      setPhone(activeUser.phone || '');
    } else {
      setView('login');
    }
  }, [activeUser]);

  // Localized option sets for the custom dropdowns
  const categoryOptions = categories.map(cat => ({
    value: cat.id,
    label: language === 'en' ? cat.nameEn : cat.nameKh
  }));

  const locationOptions = locations.map(loc => ({
    value: loc.id,
    label: language === 'en' ? loc.nameEn : loc.nameKh
  }));

  const conditionOptions = [
    { value: 'New', label: t('new') },
    { value: 'Like New', label: t('likeNew') },
    { value: 'Used', label: t('used') }
  ];

  const applyWatermark = (base64Str) => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = img.width;
        canvas.height = img.height;
        
        ctx.drawImage(img, 0, 0);
        
        const logo = new Image();
        logo.onload = () => {
          ctx.save();
          ctx.globalAlpha = 0.35; // Watermark opacity
          
          const logoSize = Math.min(canvas.width, canvas.height) * 0.25;
          const logoX = (canvas.width - logoSize) / 2;
          const logoY = (canvas.height - logoSize) / 2 - (logoSize * 0.1);
          
          ctx.drawImage(logo, logoX, logoY, logoSize, logoSize);
          
          ctx.font = `bold ${Math.max(16, logoSize * 0.22)}px 'Inter', sans-serif`;
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = '#000000';
          ctx.shadowBlur = 4;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'top';
          ctx.fillText('KhmerStore', canvas.width / 2, logoY + logoSize + 8);
          
          ctx.restore();
          resolve(canvas.toDataURL('image/jpeg', 0.85));
        };
        
        logo.onerror = () => {
          ctx.save();
          ctx.globalAlpha = 0.4;
          const fontSize = Math.max(20, canvas.width * 0.05);
          ctx.font = `bold ${fontSize}px sans-serif`;
          ctx.fillStyle = '#ffffff';
          ctx.strokeStyle = '#000000';
          ctx.lineWidth = 2;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.strokeText('KhmerStore', canvas.width / 2, canvas.height / 2);
          ctx.fillText('KhmerStore', canvas.width / 2, canvas.height / 2);
          ctx.restore();
          resolve(canvas.toDataURL('image/jpeg', 0.85));
        };
        
        logo.src = '/logo_transparent.png';
      };
      
      img.onerror = () => {
        resolve(base64Str);
      };
      
      img.src = base64Str;
    });
  };

  // Handle Image Upload and convert to Base64
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);

    files.forEach(file => {
      if (file.size > 2 * 1024 * 1024) {
        setError(t('imageTooLarge'));
        return;
      }

      const reader = new FileReader();
      reader.onloadend = async () => {
        const watermarked = await applyWatermark(reader.result);
        setImages(prev => [...prev, watermarked]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  // Specs array modifiers
  const handleSpecChange = (index, field, value) => {
    const updated = [...specs];
    updated[index][field] = value;
    setSpecs(updated);
  };

  const addSpecField = () => {
    setSpecs(prev => [...prev, { key: '', value: '' }]);
  };

  const removeSpecField = (index) => {
    setSpecs(prev => prev.filter((_, i) => i !== index));
  };

  // Submit Listing Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!title || !price || !phone || !description) {
      setError(t('fillRequired'));
      return;
    }

    // Parse specs array into object
    const specsObject = {};
    specs.forEach(s => {
      if (s.key.trim() && s.value.trim()) {
        specsObject[s.key.trim()] = s.value.trim();
      }
    });

    // Provide default category image if user uploaded nothing
    let finalImages = images;
    if (images.length === 0) {
      finalImages = [`/images/${category}_1.png`];
    }

    const listingData = {
      title,
      category,
      price: parseFloat(price),
      condition,
      location,
      phone,
      telegram: telegram.replace('@', '').trim(),
      description,
      specs: specsObject,
      images: finalImages
    };

    const res = await addListing(listingData);
    if (res.success) {
      setSuccess(t('adPostedSuccess'));
      setTimeout(() => {
        setView('home');
      }, 1500);
    } else {
      setError(t(res.errorKey));
    }
  };

  return (
    <div className="container animate-fade" style={{ padding: '30px 20px', maxWidth: '800px' }}>
      
      {/* Header Back navigation */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '30px' }}>
        <button onClick={() => setView('home')} className="btn btn-outline" style={{ padding: '8px 12px', borderRadius: '50%' }}>
          <ArrowLeft size={16} />
        </button>
        <h1 style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--text-main)' }}>
          {t('postAd')}
        </h1>
      </div>

      {error && (
        <div style={{ padding: '12px 16px', borderRadius: 'var(--radius-md)', backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--color-danger)', fontSize: '0.9rem', marginBottom: '20px' }}>
          ⚠️ {error}
        </div>
      )}

      {success && (
        <div style={{ padding: '12px 16px', borderRadius: 'var(--radius-md)', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--color-success)', fontSize: '0.9rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CheckCircle size={18} />
          <span>{success}</span>
        </div>
      )}

      {/* Main posting form */}
      <form onSubmit={handleSubmit} className="glass" style={{ borderRadius: 'var(--radius-lg)', padding: '40px 30px', background: 'var(--bg-surface)' }}>
        
        {/* Row 1: Title */}
        <div className="form-group">
          <label className="form-label">{t('adTitle')} *</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t('adTitlePlaceholder')}
            className="form-control"
            maxLength={100}
            required
          />
        </div>

        {/* Row 2: Category, Price, Condition */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }} className="post-form-row">
          <div className="form-group">
            <label className="form-label">{t('category')} *</label>
            <Select
              value={category}
              onChange={setCategory}
              options={categoryOptions}
              icon={<Tag size={14} />}
              height={45}
              ariaLabel={t('category')}
            />
          </div>

          <div className="form-group">
            <label className="form-label">{t('priceUsd')} *</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder={t('pricePlaceholder')}
              className="form-control"
              min={1}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">{t('condition')} *</label>
            <Select
              value={condition}
              onChange={setCondition}
              options={conditionOptions}
              height={45}
              ariaLabel={t('condition')}
            />
          </div>
        </div>

        {/* Row 3: Location, Contact Phone, Telegram */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }} className="post-form-row">
          <div className="form-group">
            <label className="form-label">{t('location')} *</label>
            <Select
              value={location}
              onChange={setLocation}
              options={locationOptions}
              icon={<MapPin size={14} />}
              height={45}
              ariaLabel={t('location')}
            />
          </div>

          <div className="form-group">
            <label className="form-label">{t('phoneNumber')} *</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={t('phonePlaceholder')}
              className="form-control"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">{t('telegramUsername')}</label>
            <input
              type="text"
              value={telegram}
              onChange={(e) => setTelegram(e.target.value)}
              placeholder={t('telegramPlaceholder')}
              className="form-control"
            />
          </div>
        </div>

        {/* Row 4: Description */}
        <div className="form-group">
          <label className="form-label">{t('description')} *</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={t('descPlaceholder')}
            className="form-control"
            rows={5}
            style={{ resize: 'none' }}
            required
          />
        </div>

        {/* Row 5: Specifications builder */}
        <div className="form-group" style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '20px', marginBottom: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: '700' }}>{t('specsBuilder')}</h4>
            <button
              type="button"
              onClick={addSpecField}
              className="btn btn-outline"
              style={{ padding: '6px 12px', fontSize: '0.75rem', borderRadius: '14px' }}
            >
              <Plus size={14} /> {t('addSpec')}
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {specs.map((spec, index) => (
              <div key={index} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <input 
                  type="text" 
                  value={spec.key} 
                  onChange={(e) => handleSpecChange(index, 'key', e.target.value)}
                  placeholder={t('specKeyPlaceholder')}
                  className="form-control" 
                  style={{ height: '38px', fontSize: '0.85rem' }}
                />
                <input 
                  type="text" 
                  value={spec.value} 
                  onChange={(e) => handleSpecChange(index, 'value', e.target.value)}
                  placeholder={t('specValuePlaceholder')}
                  className="form-control" 
                  style={{ height: '38px', fontSize: '0.85rem' }}
                />
                {specs.length > 1 && (
                  <button 
                    type="button" 
                    onClick={() => removeSpecField(index)} 
                    style={{ color: 'var(--color-danger)', cursor: 'pointer', padding: '6px' }}
                  >
                    <Trash size={16} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Row 6: Image upload base64 */}
        <div className="form-group">
          <label className="form-label">{t('uploadPhotos')}</label>
          <div className="image-uploader-area">
            <input 
              type="file" 
              id="image-file" 
              multiple 
              accept="image/*" 
              onChange={handleImageChange} 
              style={{ display: 'none' }}
              disabled={images.length >= 5}
            />
            <label htmlFor="image-file" style={{ cursor: images.length >= 5 ? 'not-allowed' : 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <Upload size={32} style={{ color: 'var(--color-primary)' }} />
              <p style={{ fontSize: '0.9rem', fontWeight: '600' }}>{t('uploadClick')}</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t('uploadFormats')}</p>
            </label>
          </div>

          {/* Image Previews */}
          {images.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '16px' }}>
              {images.map((img, idx) => (
                <div key={idx} style={{ position: 'relative', width: '80px', height: '80px', borderRadius: 'var(--radius-sm)', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
                  <img src={img} alt="preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <button 
                    type="button" 
                    onClick={() => removeImage(idx)} 
                    style={{ position: 'absolute', top: '2px', right: '2px', backgroundColor: 'rgba(0,0,0,0.6)', color: 'white', borderRadius: '50%', width: '18px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                  >
                    <X size={10} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Submit */}
        <button type="submit" className="btn btn-primary glow-primary" style={{ width: '100%', height: '48px', marginTop: '10px' }}>
          {t('postAd')}
        </button>

      </form>

      <style>{`
        @media (max-width: 600px) {
          .post-form-row {
            grid-template-columns: 1fr !important;
            gap: 0 !important;
          }
        }
      `}</style>

    </div>
  );
}
