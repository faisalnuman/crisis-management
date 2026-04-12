import { useTip } from '../hooks/useTip.js';

/**
 * Renders an overlay modal or inline banner for a single dismissible tip.
 *
 * Props:
 *   tipKey   (string, required) — unique key stored in the seen list
 *   title    (string, required)
 *   message  (string, required)
 *   steps    (string[], optional) — ordered list for multi-step tips
 *   inline   (boolean, optional) — render as inline banner instead of modal overlay
 */
export function TipScreen({ tipKey, title, message, steps, inline = false }) {
  const { visible, dismiss } = useTip(tipKey);

  if (!visible) return null;

  if (inline) {
    return (
      <div style={styles.banner}>
        <div style={styles.bannerContent}>
          <strong style={styles.title}>{title}</strong>
          <p style={styles.message}>{message}</p>
          {steps && steps.length > 0 && (
            <ol style={styles.steps}>
              {steps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          )}
        </div>
        <button style={styles.gotItBtn} onClick={dismiss}>
          Got it!
        </button>
      </div>
    );
  }

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h2 style={styles.title}>{title}</h2>
        <p style={styles.message}>{message}</p>
        {steps && steps.length > 0 && (
          <ol style={styles.steps}>
            {steps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        )}
        <button style={styles.gotItBtn} onClick={dismiss}>
          Got it!
        </button>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  modal: {
    backgroundColor: '#fff',
    borderRadius: '8px',
    padding: '2rem',
    maxWidth: '480px',
    width: '90%',
    boxShadow: '0 4px 24px rgba(0,0,0,0.18)',
  },
  banner: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: '1rem',
    backgroundColor: '#eef6ff',
    border: '1px solid #b3d4f5',
    borderRadius: '6px',
    padding: '1rem 1.25rem',
    margin: '1rem 0',
  },
  bannerContent: {
    flex: 1,
  },
  title: {
    display: 'block',
    marginBottom: '0.4rem',
    fontSize: '1rem',
    color: '#1a1a2e',
  },
  message: {
    margin: '0 0 0.5rem',
    color: '#333',
    fontSize: '0.95rem',
  },
  steps: {
    margin: '0.5rem 0 0',
    paddingLeft: '1.25rem',
    color: '#333',
    fontSize: '0.9rem',
  },
  gotItBtn: {
    flexShrink: 0,
    padding: '0.45rem 1.1rem',
    backgroundColor: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    alignSelf: 'flex-start',
  },
};
