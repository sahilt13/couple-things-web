import React, { useState } from 'react';
import { ArrowRight, CheckCircle, Loader2, AlertCircle } from 'lucide-react';

const BetaForm = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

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
        const errorData = await res.json().catch(() => null);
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
            color: 'white',
            outline: 'none',
            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.2)'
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
        <div className="animate-fade-in" style={{ color: 'var(--color-pink)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '6px', paddingLeft: '16px' }}>
          <AlertCircle size={14} /> {errorMessage}
        </div>
      )}
    </form>
  );
};

export default BetaForm;
