import { useState } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { shortenUrl } from './api/urlService';

function App() {

  const [originalUrl, setOriginalUrl] = useState('');
  const [customAlias, setCustomAlias] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleShorten = async () => {
    if (!originalUrl.trim()) { setError('Please enter a URL'); return; }
    if (!originalUrl.startsWith('http://') && !originalUrl.startsWith('https://')) {
      setError('URL must start with http:// or https://'); return;
    }
    setLoading(true); setError(''); setResult(null);
    try {
      const data = await shortenUrl(originalUrl, customAlias);
      setResult(data);
      toast.success('URL shortened!');
    } catch (err) {
      const message = err.response?.data?.message || 'Something went wrong';
      setError(message); toast.error(message);
    } finally { setLoading(false); }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result.shortUrl);
    toast.success('Copied to clipboard!');
  };

  const handleReset = () => {
    setOriginalUrl(''); setCustomAlias(''); setResult(null); setError('');
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --blue-deep:    #0a1628;
          --blue-dark:    #0d2147;
          --blue-mid:     #1a3a7c;
          --blue-accent:  #2563eb;
          --blue-bright:  #3b82f6;
          --blue-light:   #bfdbfe;
          --white:        #ffffff;
          --white-80:     rgba(255,255,255,0.80);
          --white-60:     rgba(255,255,255,0.60);
          --white-20:     rgba(255,255,255,0.20);
          --white-10:     rgba(255,255,255,0.10);
          --white-06:     rgba(255,255,255,0.06);
          --error:        #fca5a5;
          --error-bg:     rgba(239,68,68,0.12);
        }

        body {
          font-family: 'DM Sans', sans-serif;
          background: var(--blue-deep);
          min-height: 100vh;
          overflow-x: hidden;
        }

        .bg-scene {
          position: fixed; inset: 0; z-index: 0;
          background: radial-gradient(ellipse 80% 60% at 50% 0%, #1a3a7c 0%, #0a1628 60%);
          overflow: hidden;
        }

        .bg-scene::before {
          content: '';
          position: absolute; inset: 0;
          background-image:
            radial-gradient(circle at 20% 20%, rgba(59,130,246,0.18) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(37,99,235,0.14) 0%, transparent 50%),
            radial-gradient(circle at 60% 10%, rgba(96,165,250,0.10) 0%, transparent 40%);
        }

        .orb {
          position: absolute; border-radius: 50%;
          filter: blur(80px); pointer-events: none;
          animation: drift 12s ease-in-out infinite alternate;
        }
        .orb-1 { width: 400px; height: 400px; top: -120px; left: -100px; background: rgba(37,99,235,0.25); }
        .orb-2 { width: 300px; height: 300px; bottom: -80px; right: -60px; background: rgba(59,130,246,0.20); animation-delay: -6s; }
        .orb-3 { width: 200px; height: 200px; top: 40%; left: 60%; background: rgba(96,165,250,0.15); animation-delay: -3s; }

        @keyframes drift {
          from { transform: translate(0, 0) scale(1); }
          to   { transform: translate(30px, 20px) scale(1.08); }
        }

        .grid-overlay {
          position: absolute; inset: 0; opacity: 0.04;
          background-image: linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px);
          background-size: 48px 48px;
        }

        .page {
          position: relative; z-index: 1;
          min-height: 100vh;
          display: flex; align-items: center; justify-content: center;
          padding: 2rem 1rem;
        }

        .card {
          width: 100%; max-width: 520px;
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(24px);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 24px;
          padding: 2.5rem;
          box-shadow: 0 32px 64px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.05) inset;
          animation: fadeUp 0.6s ease both;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .badge {
          display: inline-flex; align-items: center; gap: 6px;
          background: rgba(59,130,246,0.2);
          border: 1px solid rgba(59,130,246,0.4);
          border-radius: 999px;
          padding: 4px 14px;
          font-size: 11px; font-weight: 600; letter-spacing: 0.08em;
          color: var(--blue-light); text-transform: uppercase;
          margin-bottom: 1rem;
        }

        .badge-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: var(--blue-bright);
          box-shadow: 0 0 6px var(--blue-bright);
          animation: pulse 2s ease infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.4; }
        }

        .header { text-align: center; margin-bottom: 2rem; }

        .title {
          font-family: 'Playfair Display', serif;
          font-size: 2.4rem; font-weight: 700;
          color: var(--white);
          letter-spacing: -0.02em;
          line-height: 1.1;
          margin-bottom: 0.6rem;
        }

        .title span { color: var(--blue-bright); }

        .subtitle {
          font-size: 0.9rem; font-weight: 300;
          color: var(--white-60); letter-spacing: 0.01em;
        }

        .divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent);
          margin: 1.75rem 0;
        }

        .field { margin-bottom: 1.25rem; }

        .label {
          display: block; font-size: 0.75rem; font-weight: 600;
          color: var(--white-60); letter-spacing: 0.06em;
          text-transform: uppercase; margin-bottom: 0.5rem;
        }

        .input {
          width: 100%;
          background: var(--white-06);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 12px;
          padding: 0.85rem 1.1rem;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.9rem; font-weight: 400;
          color: var(--white);
          outline: none;
          transition: border-color 0.2s, background 0.2s, box-shadow 0.2s;
        }

        .input::placeholder { color: rgba(255,255,255,0.25); }

        .input:focus {
          border-color: var(--blue-bright);
          background: rgba(59,130,246,0.08);
          box-shadow: 0 0 0 3px rgba(59,130,246,0.15);
        }

        .alias-row {
          display: flex; align-items: stretch;
          background: var(--white-06);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 12px; overflow: hidden;
          transition: border-color 0.2s, box-shadow 0.2s;
        }

        .alias-row:focus-within {
          border-color: var(--blue-bright);
          box-shadow: 0 0 0 3px rgba(59,130,246,0.15);
        }

        .alias-prefix {
          padding: 0.85rem 1rem;
          font-size: 0.8rem; font-weight: 500;
          color: var(--white-60);
          background: rgba(255,255,255,0.04);
          border-right: 1px solid rgba(255,255,255,0.10);
          white-space: nowrap; display: flex; align-items: center;
        }

        .alias-input {
          flex: 1; padding: 0.85rem 1rem;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.9rem; color: var(--white);
          background: transparent; border: none; outline: none;
        }

        .alias-input::placeholder { color: rgba(255,255,255,0.25); }

        .error-box {
          background: var(--error-bg);
          border: 1px solid rgba(252,165,165,0.3);
          border-radius: 10px; padding: 0.75rem 1rem;
          font-size: 0.82rem; color: var(--error);
          margin-bottom: 1.25rem;
        }

        .btn-shorten {
          width: 100%;
          background: linear-gradient(135deg, var(--blue-accent) 0%, var(--blue-bright) 100%);
          border: none; border-radius: 12px;
          padding: 0.95rem;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.95rem; font-weight: 600;
          color: var(--white); cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 8px;
          transition: opacity 0.2s, transform 0.15s, box-shadow 0.2s;
          box-shadow: 0 4px 20px rgba(37,99,235,0.4);
          letter-spacing: 0.01em;
        }

        .btn-shorten:hover:not(:disabled) {
          opacity: 0.92; transform: translateY(-1px);
          box-shadow: 0 8px 28px rgba(37,99,235,0.5);
        }

        .btn-shorten:active:not(:disabled) { transform: translateY(0); }
        .btn-shorten:disabled { opacity: 0.5; cursor: not-allowed; }

        .spinner {
          width: 16px; height: 16px; border-radius: 50%;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: white;
          animation: spin 0.7s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        .result-card {
          margin-top: 1.75rem;
          background: rgba(37,99,235,0.10);
          border: 1px solid rgba(59,130,246,0.30);
          border-radius: 16px; padding: 1.5rem;
          animation: fadeUp 0.4s ease both;
        }

        .result-label {
          font-size: 0.72rem; font-weight: 600;
          color: var(--blue-light); letter-spacing: 0.08em;
          text-transform: uppercase; margin-bottom: 0.75rem;
          display: flex; align-items: center; gap: 6px;
        }

        .result-label::before {
          content: ''; width: 8px; height: 8px; border-radius: 50%;
          background: #4ade80; box-shadow: 0 0 8px #4ade80; flex-shrink: 0;
        }

        .url-display {
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.10);
          border-radius: 10px; padding: 0.85rem 1rem;
          margin-bottom: 1rem;
          font-size: 0.95rem; font-weight: 500;
          color: var(--white);
          word-break: break-all; letter-spacing: 0.01em;
        }

        .actions { display: flex; gap: 0.6rem; }

        .btn-copy {
          flex: 1; padding: 0.65rem;
          background: var(--blue-accent);
          border: none; border-radius: 9px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.82rem; font-weight: 600;
          color: white; cursor: pointer;
          transition: opacity 0.2s, transform 0.15s;
        }
        .btn-copy:hover { opacity: 0.88; transform: translateY(-1px); }

        .btn-visit {
          flex: 1; padding: 0.65rem;
          background: transparent;
          border: 1px solid rgba(59,130,246,0.4);
          border-radius: 9px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.82rem; font-weight: 600;
          color: var(--blue-light); cursor: pointer;
          text-decoration: none; text-align: center;
          display: flex; align-items: center; justify-content: center;
          transition: background 0.2s, transform 0.15s;
        }
        .btn-visit:hover { background: rgba(59,130,246,0.12); transform: translateY(-1px); }

        .btn-new {
          flex: 1; padding: 0.65rem;
          background: transparent;
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 9px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.82rem; font-weight: 600;
          color: var(--white-60); cursor: pointer;
          transition: background 0.2s, transform 0.15s;
        }
        .btn-new:hover { background: var(--white-06); transform: translateY(-1px); }

        .stats {
          display: flex; justify-content: space-between;
          margin-top: 1rem; padding-top: 1rem;
          border-top: 1px solid rgba(255,255,255,0.08);
          font-size: 0.75rem; color: var(--white-60); font-weight: 400;
        }

        .footer {
          text-align: center; margin-top: 1.75rem;
          font-size: 0.72rem; color: var(--white-60);
          letter-spacing: 0.04em; font-weight: 300;
        }
      `}</style>

      <div className="bg-scene">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="grid-overlay" />
      </div>

      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#1a3a7c',
            color: '#fff',
            border: '1px solid rgba(59,130,246,0.4)',
            borderRadius: '10px',
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '0.85rem',
          }
        }}
      />

      <div className="page">
        <div className="card">

          <div className="header">
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.75rem' }}>
              <div className="badge">
                <div className="badge-dot" />
                URL Shortener
              </div>
            </div>
            <h1 className="title">
              Shorten.<br /><span>Share.</span> Succeed.
            </h1>
            <p className="subtitle">
              Transform long URLs into clean, shareable links — instantly.
            </p>
          </div>

          <div className="divider" />

          <div className="field">
            <label className="label">Long URL</label>
            <input
              className="input"
              type="text"
              value={originalUrl}
              onChange={(e) => setOriginalUrl(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleShorten()}
              placeholder="https://your-very-long-url.com/goes/here"
            />
          </div>

          <div className="field">
            <label className="label">
              Custom Alias{' '}
              <span style={{ color: 'rgba(255,255,255,0.30)', fontWeight: 300, textTransform: 'none', letterSpacing: 0 }}>
                (optional)
              </span>
            </label>
            <div className="alias-row">
              <span className="alias-prefix">Your Preferred Alias :/</span>
              <input
                className="alias-input"
                type="text"
                value={customAlias}
                onChange={(e) => setCustomAlias(e.target.value)}
                placeholder="my-alias"
              />
            </div>
          </div>

          {error && <div className="error-box">⚠️ {error}</div>}

          <button className="btn-shorten" onClick={handleShorten} disabled={loading}>
            {loading
              ? <><div className="spinner" /> Shortening...</>
              : <>✂️ Shorten URL</>
            }
          </button>

          {result && (
            <div className="result-card">
              <div className="result-label">Your short URL is ready</div>
              <div className="url-display">{result.shortUrl}</div>
              <div className="actions">
                <button className="btn-copy" onClick={handleCopy}>📋 Copy</button>
                <a className="btn-visit" href={result.shortUrl} target="_blank" rel="noopener noreferrer">🔗 Visit</a>
                <button className="btn-new" onClick={handleReset}>🔄 New</button>
              </div>
              <div className="stats">
                <span>📅 Expires: {new Date(result.expiresAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                <span>👆 Clicks: {result.clickCount}</span>
              </div>
            </div>
          )}

          <div className="footer">Built with Spring Boot · Redis · React</div>

        </div>
      </div>
    </>
  );
}

export default App;