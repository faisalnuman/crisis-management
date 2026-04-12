import { useState, useContext } from 'react';
import { TipContext } from '../context/TipProvider.jsx';
import { resetAllTips } from '../utils/tipStore.js';

/**
 * Profile / Settings page.
 * Includes a "Tips & Onboarding" section where users can re-enable all tips.
 */
export function ProfileSettings() {
  const ctx = useContext(TipContext);
  const [confirmed, setConfirmed] = useState(false);

  function handleResetTips() {
    if (ctx) {
      ctx.resetAllTips();
    } else {
      resetAllTips();
    }
    setConfirmed(true);
  }

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>Profile Settings</h1>

      <section style={styles.section}>
        <h2 style={styles.sectionHeading}>Tips &amp; Onboarding</h2>
        <p style={styles.description}>
          Re-enable all in-app tips and onboarding hints. They will appear again
          on your next visit.
        </p>

        <button
          style={styles.resetBtn}
          onClick={handleResetTips}
          disabled={confirmed}
        >
          Re-enable all tips
        </button>

        {confirmed && (
          <p style={styles.confirmation}>
            Tips have been reset. You&apos;ll see them again on your next visit.
          </p>
        )}
      </section>
    </div>
  );
}

const styles = {
  page: {
    maxWidth: '640px',
    margin: '2rem auto',
    padding: '0 1rem',
    fontFamily: 'system-ui, sans-serif',
  },
  heading: {
    fontSize: '1.6rem',
    marginBottom: '2rem',
    color: '#1a1a2e',
  },
  section: {
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    padding: '1.5rem',
    marginBottom: '1.5rem',
  },
  sectionHeading: {
    fontSize: '1.1rem',
    marginTop: 0,
    marginBottom: '0.75rem',
    color: '#1a1a2e',
  },
  description: {
    color: '#555',
    fontSize: '0.95rem',
    marginBottom: '1rem',
  },
  resetBtn: {
    padding: '0.5rem 1.25rem',
    backgroundColor: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '0.9rem',
  },
  confirmation: {
    marginTop: '0.75rem',
    color: '#16a34a',
    fontSize: '0.9rem',
  },
};
