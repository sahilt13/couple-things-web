import React, { useState } from 'react';
import { ArrowRight, CheckCircle, Loader2, AlertCircle } from 'lucide-react';

const BetaForm = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  // TEMPORARY DIAGNOSTIC — a location marker from the server, shown so the
  // production failure can be read from the page instead of the Vercel logs.
  // Remove along with the `stage` fields in api/beta-signup.ts.
  const [debugInfo, setDebugInfo] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    
    try {
      // Send the email to our secure native Vercel API
      const res = await fetch('/api/beta-signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });

      if (!res.ok) {
        // `.json()` can fail outright — if the function crashes before it can
        // respond, Vercel returns an HTML error page. Recording that as its own
        // case matters: it is exactly what happened in production, and the old
        // code collapsed it into the same generic message as a handled error,
        // which is why it looked like a signup problem rather than a crash.
        const errorData = await res.json().catch(() => null);

        // TEMPORARY DIAGNOSTIC — remove with the server-side `stage` markers.
        const marks = errorData
          ? [errorData.stage && `stage:${errorData.stage}`, errorData.code && `code:${errorData.code}`, errorData.shape]
              .filter(Boolean)
              .join(' · ')
          : `http ${res.status} · no JSON body (function crashed)`;
        setDebugInfo(marks);

        throw new Error(errorData?.error || 'Failed to join waitlist');
      }

      setStatus('success');
      setEmail('');
    } catch (err: any) {
      setStatus('error');
      setErrorMessage(err.message || 'Something went wrong. Please try again.');
    }
  };

  if (status === 'success') {
    return (
      <div className="glass animate-fade-in" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '16px', borderLeft: '4px solid var(--color-green)' }}>
        <CheckCircle color="var(--color-green)" size={32} />
        <div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '4px' }}>You're on the list!</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Keep an eye on your inbox for the exclusive beta invite.</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%', maxWidth: '450px' }}>
      <div style={{ display: 'flex', gap: '8px', position: 'relative' }}>
        <input
          type="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="mobile-waitlist-input"
          style={{
            flex: 1,
            borderRadius: '999px',
            border: '1px solid var(--border-color)',
            background: 'var(--bg-secondary)',
            // Was hardcoded 'white' — a leftover from when this site had a dark
            // background. Since the light-theme revamp that put white text on
            // an almost-white field, so what you typed was invisible.
            color: 'var(--text-primary)',
            outline: 'none',
            // Softened for the same reason: an inset shadow at 0.2 black was
            // tuned for a dark field and reads as grime on a pale one.
            boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.05)'
          }}
          onFocus={(e) => e.target.style.borderColor = 'var(--color-purple)'}
          onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
        />
        <button 
          type="submit" 
          className="btn btn-primary mobile-waitlist-btn"
          disabled={status === 'loading'}
          style={{ position: 'absolute', right: '6px', top: '6px', bottom: '6px' }}
        >
          {status === 'loading' ? <Loader2 className="animate-spin" /> : (
            <>Join Waitlist <ArrowRight size={18} className="mobile-btn-icon" style={{ marginLeft: '8px' }} /></>
          )}
        </button>
      </div>
      
      {status === 'error' && (
        <div className="animate-fade-in" style={{ paddingLeft: '16px' }}>
          <div style={{ color: 'var(--color-pink)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <AlertCircle size={14} /> {errorMessage}
          </div>
          {/* TEMPORARY DIAGNOSTIC — remove with the server-side stage markers. */}
          {debugInfo && (
            <div style={{ marginTop: '6px', fontSize: '0.72rem', fontFamily: 'ui-monospace,SFMono-Regular,Menlo,monospace', color: 'var(--text-secondary)', wordBreak: 'break-all' }}>
              {debugInfo}
            </div>
          )}
        </div>
      )}
    </form>
  );
};

export default BetaForm;
