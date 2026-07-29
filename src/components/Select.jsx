import React, { useContext, useEffect, useId, useRef, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Check, ChevronDown } from 'lucide-react';

/**
 * Accessible, theme-aware dropdown used everywhere in place of <select>.
 *
 * Native option lists are drawn by the OS: they ignore our dark theme and the
 * Khmer webfont, and browsers render the collapsed control inconsistently
 * (duplicate carets when `appearance:none` is only partially applied). This
 * component renders its own listbox so both problems go away.
 *
 * options: [{ value, label, icon?, count? }]
 */
export default function Select({
  value,
  onChange,
  options = [],
  icon = null,
  placeholder = '',
  disabled = false,
  height = 40,
  ariaLabel,
  emptyText = 'No options',
  style = {}
}) {
  const { language } = useContext(AppContext);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [dropUp, setDropUp] = useState(false);

  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const typeahead = useRef({ text: '', at: 0 });
  const listboxId = useId();

  const selectedIndex = options.findIndex(o => o.value === value);
  const selected = selectedIndex >= 0 ? options[selectedIndex] : null;

  // Open below by default, flip up when the viewport bottom is too close.
  const openMenu = () => {
    if (disabled) return;
    const rect = triggerRef.current?.getBoundingClientRect();
    if (rect) {
      const spaceBelow = window.innerHeight - rect.bottom;
      setDropUp(spaceBelow < 280 && rect.top > spaceBelow);
    }
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0);
    setOpen(true);
  };

  const closeMenu = ({ refocus = true } = {}) => {
    setOpen(false);
    setActiveIndex(-1);
    if (refocus) triggerRef.current?.focus();
  };

  const commit = (index) => {
    const option = options[index];
    if (!option || option.disabled) return;
    onChange(option.value);
    closeMenu();
  };

  // Keep the highlighted row in view while arrowing through a long list.
  useEffect(() => {
    if (!open || activeIndex < 0) return;
    const node = menuRef.current?.children?.[activeIndex];
    node?.scrollIntoView({ block: 'nearest' });
  }, [open, activeIndex]);

  // Close when focus leaves the widget entirely (tabbing away).
  useEffect(() => {
    if (!open) return;
    const onFocusOut = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener('focusin', onFocusOut);
    return () => document.removeEventListener('focusin', onFocusOut);
  }, [open]);

  const moveActive = (delta) => {
    if (!options.length) return;
    setActiveIndex(prev => {
      let next = prev;
      for (let i = 0; i < options.length; i++) {
        next = (next + delta + options.length) % options.length;
        if (!options[next]?.disabled) return next;
      }
      return prev;
    });
  };

  const handleKeyDown = (e) => {
    if (disabled) return;

    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
        e.preventDefault();
        openMenu();
      }
      return;
    }

    switch (e.key) {
      case 'Escape':
        e.preventDefault();
        closeMenu();
        break;
      case 'ArrowDown':
        e.preventDefault();
        moveActive(1);
        break;
      case 'ArrowUp':
        e.preventDefault();
        moveActive(-1);
        break;
      case 'Home':
        e.preventDefault();
        setActiveIndex(0);
        break;
      case 'End':
        e.preventDefault();
        setActiveIndex(options.length - 1);
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        commit(activeIndex);
        break;
      case 'Tab':
        closeMenu({ refocus: false });
        break;
      default: {
        // Type-ahead: jump to the first label starting with what was typed.
        if (e.key.length !== 1 || e.ctrlKey || e.altKey || e.metaKey) return;
        const now = Date.now();
        const text = (now - typeahead.current.at < 800 ? typeahead.current.text : '') + e.key.toLowerCase();
        typeahead.current = { text, at: now };
        const found = options.findIndex(o => String(o.label).toLowerCase().startsWith(text));
        if (found >= 0) setActiveIndex(found);
      }
    }
  };

  return (
    <div
      ref={rootRef}
      className={`ks-select${open ? ' ks-select--open' : ''}`}
      style={style}
      lang={language === 'kh' ? 'km' : 'en'}
    >
      {open && (
        <div
          className="ks-select__backdrop"
          onMouseDown={(e) => {
            e.preventDefault();
            closeMenu({ refocus: false });
          }}
        />
      )}

      <button
        ref={triggerRef}
        type="button"
        className="ks-select__trigger"
        style={{ height: `${height}px` }}
        disabled={disabled}
        onClick={() => (open ? closeMenu() : openMenu())}
        onKeyDown={handleKeyDown}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        aria-label={ariaLabel}
      >
        {icon && <span className="ks-select__icon">{icon}</span>}
        <span className={`ks-select__value${selected ? '' : ' ks-select__value--placeholder'}`}>
          {selected ? selected.label : placeholder}
        </span>
        <span className="ks-select__caret">
          <ChevronDown size={16} />
        </span>
      </button>

      {open && (
        <ul
          ref={menuRef}
          id={listboxId}
          className={`ks-select__menu ks-select__menu--${dropUp ? 'up' : 'down'}`}
          role="listbox"
          aria-label={ariaLabel}
          aria-activedescendant={activeIndex >= 0 ? `${listboxId}-opt-${activeIndex}` : undefined}
        >
          {options.length === 0 && <li className="ks-select__empty">{emptyText}</li>}

          {options.map((option, index) => {
            const isSelected = option.value === value;
            const isActive = index === activeIndex;
            return (
              <li
                key={option.value}
                id={`${listboxId}-opt-${index}`}
                role="option"
                aria-selected={isSelected}
                aria-disabled={option.disabled || undefined}
                className={
                  'ks-select__option' +
                  (isActive ? ' ks-select__option--active' : '') +
                  (isSelected ? ' ks-select__option--selected' : '')
                }
                onMouseEnter={() => setActiveIndex(index)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => commit(index)}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                  {option.icon && <span className="ks-select__icon">{option.icon}</span>}
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{option.label}</span>
                </span>

                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {typeof option.count === 'number' && (
                    <span className="ks-select__count">{option.count}</span>
                  )}
                  {isSelected && (
                    <span className="ks-select__option-check">
                      <Check size={14} />
                    </span>
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
