import React, { useContext, useEffect, useRef, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Check, Copy, Link2, Send, Share2, Store, X } from 'lucide-react';

/**
 * Modal that hands a seller the public link to their own storefront.
 * Anyone opening that link lands on SellerShop and sees only this seller's ads.
 */
export default function ShareShopModal({ userId, userName, onClose }) {
  const { t, getShopUrl, language } = useContext(AppContext);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);
  const closeRef = useRef(null);

  const shopUrl = getShopUrl(userId);
  const shareText =
    language === 'kh'
      ? `មើលផលិតផលរបស់ ${userName} នៅលើ KhmerStore`
      : `Check out ${userName}'s listings on KhmerStore`;

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    // Freeze background scrolling while the dialog is open
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const handleCopy = async () => {
    try {
      // navigator.clipboard needs a secure context; fall back to the input
      // selection so copying still works over plain http on a LAN address.
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(shopUrl);
      } else {
        inputRef.current?.select();
        document.execCommand('copy');
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      inputRef.current?.select();
    }
  };

  const handleNativeShare = async () => {
    try {
      await navigator.share({ title: `${userName} — KhmerStore`, text: shareText, url: shopUrl });
    } catch {
      /* user dismissed the share sheet */
    }
  };

  const shareTargets = [
    {
      key: 'telegram',
      label: 'Telegram',
      color: '#229ed9',
      icon: <Send size={16} />,
      href: `https://t.me/share/url?url=${encodeURIComponent(shopUrl)}&text=${encodeURIComponent(shareText)}`
    },
    {
      key: 'facebook',
      label: 'Facebook',
      color: '#1877f2',
      icon: <Share2 size={16} />,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shopUrl)}`
    },
    {
      key: 'whatsapp',
      label: 'WhatsApp',
      color: '#25d366',
      icon: <Send size={16} />,
      href: `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shopUrl}`)}`
    }
  ];

  return (
    <div
      className="ks-modal-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="ks-modal" role="dialog" aria-modal="true" aria-label={t('shareMyShop')}>
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            padding: '20px 22px',
            borderBottom: '1px solid var(--border-color)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
            <div
              className="flex-center"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
                color: 'white',
                flexShrink: 0
              }}
            >
              <Store size={18} />
            </div>
            <div style={{ minWidth: 0 }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: '800', color: 'var(--text-main)' }}>
                {t('shareMyShop')}
              </h3>
              <p
                style={{
                  fontSize: '0.78rem',
                  color: 'var(--text-muted)',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}
              >
                {userName}
              </p>
            </div>
          </div>

          <button
            ref={closeRef}
            onClick={onClose}
            className="btn-ghost flex-center"
            style={{ width: '32px', height: '32px', borderRadius: '50%', cursor: 'pointer', flexShrink: 0 }}
            aria-label={t('close')}
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: '22px' }}>
          <p
            style={{
              fontSize: '0.85rem',
              color: 'var(--text-muted)',
              lineHeight: '1.7',
              marginBottom: '18px'
            }}
          >
            {t('shopShareHint')}
          </p>

          <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Link2 size={13} />
            {t('yourShopLink')}
          </label>

          <div style={{ display: 'flex', gap: '8px', marginBottom: '22px' }}>
            <input
              ref={inputRef}
              type="text"
              value={shopUrl}
              readOnly
              onFocus={(e) => e.target.select()}
              className="form-control"
              style={{ fontSize: '0.82rem', height: '44px', fontFamily: 'var(--font-latin)' }}
              aria-label={t('yourShopLink')}
            />
            <button
              onClick={handleCopy}
              className={`btn ${copied ? 'btn-secondary' : 'btn-primary'}`}
              style={{ height: '44px', flexShrink: 0, minWidth: '112px' }}
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              <span>{copied ? t('copied') : t('copyLink')}</span>
            </button>
          </div>

          {copied && (
            <div
              style={{
                padding: '10px 14px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                color: 'var(--color-success)',
                fontSize: '0.82rem',
                marginBottom: '18px'
              }}
            >
              ✓ {t('shopLinkCopied')}
            </div>
          )}

          <p className="form-label" style={{ marginBottom: '10px' }}>{t('shareVia')}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {shareTargets.map(target => (
              <a
                key={target.key}
                href={target.href}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
                style={{
                  flex: '1 1 120px',
                  height: '42px',
                  fontSize: '0.85rem',
                  color: target.color,
                  borderColor: target.color
                }}
              >
                {target.icon}
                <span>{target.label}</span>
              </a>
            ))}

            {typeof navigator !== 'undefined' && navigator.share && (
              <button
                onClick={handleNativeShare}
                className="btn btn-outline"
                style={{ flex: '1 1 120px', height: '42px', fontSize: '0.85rem' }}
              >
                <Share2 size={16} />
                <span>{t('moreOptions')}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
