import { useState, useCallback } from 'react';

function sanitise(str) {
  return String(str).replace(/[<>"'&]/g, (c) => ({
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
    '&': '&amp;',
  }[c]));
}

function isRateLimited(key) {
  try {
    const last = parseInt(localStorage.getItem(key) || '0', 10);
    const now = Date.now();
    if (now - last < 60_000) return true;
    localStorage.setItem(key, String(now));
    return false;
  } catch {
    return false;
  }
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * useForm
 *
 * @param {object} config
 * @param {string} config.storageKey  - localStorage key for rate limiting
 * @param {string} config.formType    - label sent with payload (_type field)
 * @param {string} [config.endpoint]  - POST URL; omit for demo/console mode
 */
export function useForm({ storageKey, formType, endpoint }) {
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [errors, setErrors] = useState({});

  const validate = useCallback((fields) => {
    const errs = {};
    if (!fields.email?.trim()) errs.email = 'Email is required';
    else if (!validateEmail(fields.email)) errs.email = 'Enter a valid email address';
    return errs;
  }, []);

  const submit = useCallback(
    async (fields, honeypot) => {
      // Honeypot — silent drop
      if (honeypot) return;

      // Rate limit
      if (isRateLimited(storageKey)) {
        setErrors({ _global: 'Please wait a moment before submitting again.' });
        return;
      }

      // Validate
      const errs = validate(fields);
      if (Object.keys(errs).length > 0) {
        setErrors(errs);
        return;
      }

      setErrors({});
      setStatus('submitting');

      // Sanitise
      const payload = {};
      Object.keys(fields).forEach((k) => {
        payload[k] = sanitise(fields[k]);
      });
      payload._type = formType;
      payload._ts = new Date().toISOString();

      try {
        if (endpoint) {
          const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(payload),
          });
          if (!res.ok) throw new Error('Network error');
        } else {
          // Demo mode
          console.info('[Apex CyberIntel] Form submission:', payload);
          await new Promise((r) => setTimeout(r, 700));
        }
        setStatus('success');
      } catch {
        setStatus('error');
        setErrors({ _global: 'Something went wrong. Please try again.' });
      }
    },
    [storageKey, formType, endpoint, validate]
  );

  const reset = useCallback(() => {
    setStatus('idle');
    setErrors({});
  }, []);

  return { status, errors, submit, reset };
}
