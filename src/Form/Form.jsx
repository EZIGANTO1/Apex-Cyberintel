import './Form.css';

// ─── Success state ─────────────────────────────────────────
export function FormSuccess({ title, message }) {
  return (
    <div className="form__success" role="alert" aria-live="polite">
      <svg className="form__success-icon" width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 20l6 6 11-11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <h4>{title}</h4>
      <p>{message}</p>
    </div>
  );
}

// ─── Field ─────────────────────────────────────────────────
export function FormField({ label, id, error, optional, children }) {
  return (
    <div className="form__field">
      <label className="form__label" htmlFor={id}>
        {label}{' '}
        {optional
          ? <span style={{ color: 'var(--text-3)' }}>(optional)</span>
          : <span aria-hidden="true">*</span>}
      </label>
      {children}
      {error && <span className="form__error" role="alert">{error}</span>}
    </div>
  );
}

// ─── Input ─────────────────────────────────────────────────
export function FormInput({ id, type = 'text', error, ...props }) {
  return (
    <input
      id={id}
      type={type}
      className={`form__input${error ? ' form__input--error' : ''}`}
      aria-invalid={!!error}
      aria-describedby={error ? `${id}-error` : undefined}
      {...props}
    />
  );
}
