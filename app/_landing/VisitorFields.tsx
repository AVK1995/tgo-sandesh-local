'use client';

/**
 * The visitor modal's two themed dropdowns: the WhatsApp country code and the
 * profession. Custom rather than <select>, whose open list is the browser's
 * own grey panel.
 *
 * Both lists are PORTALLED into the modal overlay and position:fixed. In place
 * they would be clipped by the form's scrolling body. They open upward when
 * there is no room below.
 */
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
  type RefObject,
} from 'react';
import { createPortal } from 'react-dom';

import { CaretDownIcon, CheckIcon } from '@/components/shared/icons';
import { COUNTRIES, countryByCode } from '@/lib/countries';
import { PROFESSIONS } from '@/lib/visitor';

const GAP = 6;
const EDGE = 12;
const MAX_HEIGHT = 320;

function DropPanel({
  anchor,
  onClose,
  children,
}: {
  anchor: RefObject<HTMLDivElement | null>;
  onClose: () => void;
  children: ReactNode;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<CSSProperties | null>(null);

  const place = useCallback(() => {
    const r = anchor.current?.getBoundingClientRect();
    if (!r) return;
    const below = window.innerHeight - r.bottom - GAP - EDGE;
    const above = r.top - GAP - EDGE;
    const down = below >= 240 || below >= above;
    setPos({
      left: r.left,
      width: r.width,
      maxHeight: Math.min(MAX_HEIGHT, Math.max(140, down ? below : above)),
      ...(down ? { top: r.bottom + GAP } : { bottom: window.innerHeight - r.top + GAP }),
    });
  }, [anchor]);

  useEffect(() => {
    place();
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!anchor.current?.contains(t) && !panel.current?.contains(t)) onClose();
    };
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true); // capture: the form body scrolls
    document.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [anchor, onClose, place]);

  const host = anchor.current?.closest('.vm');
  if (!host || !pos) return null;
  return createPortal(
    <div className="vm-drop" ref={panel} style={pos}>
      {children}
    </div>,
    host,
  );
}

/** Moves the highlight; returns null for a key that is not a movement. */
function moveTo(key: string, i: number, last: number): number | null {
  if (key === 'ArrowDown') return Math.min(last, i + 1);
  if (key === 'ArrowUp') return Math.max(0, i - 1);
  if (key === 'Home') return 0;
  if (key === 'End') return last;
  return null;
}

/** Esc closes the list only: the modal listens for it too, on window. */
const swallow = (e: KeyboardEvent) => {
  e.preventDefault();
  e.nativeEvent.stopImmediatePropagation();
};

/** Ref for the highlighted option: it runs as the highlight lands on one. */
const keepInView = (node: HTMLLIElement | null) => node?.scrollIntoView({ block: 'nearest' });

export function PhoneField({
  id,
  country,
  onCountry,
  value,
  onChange,
  onBlur,
  error,
}: {
  id: string;
  country: string;
  onCountry: (code: string) => void;
  value: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  error?: string;
}) {
  const selected = countryByCode(country);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const close = useCallback(() => setOpen(false), []);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COUNTRIES;
    const digits = q.replace(/^\+/, '');
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase() === q ||
        (/^\d+$/.test(digits) && c.dial.slice(1).startsWith(digits)),
    );
  }, [query]);

  const toggle = () => {
    if (open) return close();
    setQuery('');
    setActive(COUNTRIES.indexOf(selected));
    setOpen(true);
  };
  const choose = (code: string) => {
    onCountry(code);
    close();
    trigger.current?.focus();
  };

  const onSearchKey = (e: KeyboardEvent) => {
    const next = moveTo(e.key, active, matches.length - 1);
    if (next !== null) {
      e.preventDefault();
      setActive(next);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (matches[active]) choose(matches[active].code);
    } else if (e.key === 'Escape') {
      swallow(e);
      close();
      trigger.current?.focus();
    } else if (e.key === 'Tab') {
      e.preventDefault();
      close();
      trigger.current?.focus();
    }
  };

  return (
    <div className={`vm-phone${error ? ' is-invalid' : ''}`} ref={wrap}>
      <button
        ref={trigger}
        type="button"
        className="vm-code"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Country code: ${selected.name} ${selected.dial}`}
        onClick={toggle}
      >
        <span className="vm-chip" aria-hidden>{selected.code}</span>
        <span aria-hidden>{selected.dial}</span>
        <span className={`vm-caret${open ? ' is-open' : ''}`}><CaretDownIcon size={14} /></span>
      </button>
      <input
        id={id}
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        maxLength={24}
        placeholder={country === 'IN' ? '98765 43210' : 'WhatsApp number'}
        aria-required
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        value={value}
        onChange={(e) => onChange(e.target.value.replace(/[^\d\s()+-]/g, ''))}
        onBlur={onBlur}
      />

      {open && (
        <DropPanel anchor={wrap} onClose={close}>
          <input
            /* Mounts with the panel, so this is "focus the search on open". */
            autoFocus
            className="vm-search"
            type="text"
            role="combobox"
            aria-expanded
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={matches[active] ? `${listId}-${matches[active].code}` : undefined}
            aria-label="Search countries"
            placeholder="Search country or code"
            autoComplete="off"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onSearchKey}
          />
          <ul className="vm-list" role="listbox" id={listId} aria-label="Countries">
            {matches.map((c, i) => (
              <li
                key={c.code}
                id={`${listId}-${c.code}`}
                ref={i === active ? keepInView : undefined}
                role="option"
                aria-selected={c.code === country}
                className={`vm-option${i === active ? ' is-active' : ''}`}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choose(c.code)}
              >
                <span className="vm-chip">{c.code}</span>
                <span className="vm-option-name">{c.name}</span>
                <span className="vm-option-dial">{c.dial}</span>
              </li>
            ))}
            {matches.length === 0 && <li className="vm-empty">No country found</li>}
          </ul>
        </DropPanel>
      )}
    </div>
  );
}

export function ProfessionField({
  labelId,
  errorId,
  value,
  onChange,
  onBlur,
  error,
}: {
  labelId: string;
  errorId: string;
  value: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  error?: string;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const listId = useId();
  const close = useCallback(() => setOpen(false), []);

  const show = () => {
    setActive(Math.max(0, (PROFESSIONS as readonly string[]).indexOf(value)));
    setOpen(true);
  };
  const choose = (option: string) => {
    onChange(option);
    close();
  };

  const onKey = (e: KeyboardEvent) => {
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        show();
      }
      return;
    }
    const next = moveTo(e.key, active, PROFESSIONS.length - 1);
    if (next !== null) {
      e.preventDefault();
      setActive(next);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      choose(PROFESSIONS[active]);
    } else if (e.key === 'Escape') {
      swallow(e);
      close();
    } else if (e.key === 'Tab') {
      close();
    }
  };

  return (
    <div ref={wrap}>
      <button
        type="button"
        className={`vm-select${value ? '' : ' is-empty'}${error ? ' is-invalid' : ''}`}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        aria-labelledby={`${labelId} ${listId}-value`}
        aria-required
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onClick={() => (open ? close() : show())}
        onKeyDown={onKey}
        onBlur={onBlur}
      >
        <span id={`${listId}-value`}>{value || 'Select an option'}</span>
        <span className={`vm-caret${open ? ' is-open' : ''}`}><CaretDownIcon size={16} /></span>
      </button>

      {open && (
        <DropPanel anchor={wrap} onClose={close}>
          <ul className="vm-list is-solo" role="listbox" id={listId} aria-labelledby={labelId}>
            {PROFESSIONS.map((o, i) => (
              <li
                key={o}
                id={`${listId}-${i}`}
                ref={i === active ? keepInView : undefined}
                role="option"
                aria-selected={o === value}
                className={`vm-option${i === active ? ' is-active' : ''}`}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choose(o)}
              >
                <span className="vm-option-name">{o}</span>
                {o === value && <CheckIcon size={14} />}
              </li>
            ))}
          </ul>
        </DropPanel>
      )}
    </div>
  );
}
