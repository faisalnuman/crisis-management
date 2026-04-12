import { useState } from 'react';
import { TipScreen } from './components/TipScreen.jsx';
import { ProfileSettings } from './pages/ProfileSettings.jsx';

export function App() {
  const [page, setPage] = useState('home');

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif' }}>
      <nav style={styles.nav}>
        <button style={styles.navBtn} onClick={() => setPage('home')}>Home</button>
        <button style={styles.navBtn} onClick={() => setPage('settings')}>Profile Settings</button>
      </nav>

      {page === 'home' && (
        <main style={styles.main}>
          <h1>Crisis Management</h1>

          {/* Example modal tip — shown once per user, auto-reset on version bump */}
          <TipScreen
            tipKey="welcome"
            title="Welcome to Crisis Management"
            message="This app helps you coordinate and resolve critical incidents efficiently."
            steps={[
              'Create an incident from the dashboard.',
              'Assign responders and set severity.',
              'Track resolution in real time.',
            ]}
          />

          {/* Example inline banner tip */}
          <TipScreen
            tipKey="dashboard-overview"
            title="Dashboard tip"
            message="Pin your most-used views to the top bar for quick access."
            inline
          />

          <p style={{ color: '#555' }}>
            Main application content goes here.
          </p>
        </main>
      )}

      {page === 'settings' && <ProfileSettings />}
    </div>
  );
}

const styles = {
  nav: {
    display: 'flex',
    gap: '0.5rem',
    padding: '0.75rem 1rem',
    backgroundColor: '#1e3a5f',
  },
  navBtn: {
    padding: '0.4rem 0.9rem',
    backgroundColor: 'transparent',
    color: '#fff',
    border: '1px solid rgba(255,255,255,0.4)',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  main: {
    maxWidth: '720px',
    margin: '2rem auto',
    padding: '0 1rem',
  },
};
