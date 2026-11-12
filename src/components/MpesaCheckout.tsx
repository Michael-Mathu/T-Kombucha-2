import React, { useState, useEffect } from 'react';
import { Smartphone, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import './MpesaCheckout.css';

interface MpesaCheckoutProps {
  amount: number;
  defaultPhone?: string;
  onSuccess?: (receiptNumber: string) => void;
  onCancel?: () => void;
}

export default function MpesaCheckout({ amount, defaultPhone, onSuccess, onCancel }: MpesaCheckoutProps) {
  const [phoneRaw, setPhoneRaw] = useState(defaultPhone ?? '');
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<'IDLE' | 'INITIATING' | 'POLLING' | 'SUCCESS' | 'FAILED'>('IDLE');
  const [checkoutId, setCheckoutId] = useState<string | null>(null);
  const [receiptMsg, setReceiptMsg] = useState('');

  // Auto-format to 254...
  const formatPhone = (val: string) => {
    let clean = val.replace(/\D/g, '');
    if (clean.startsWith('07') || clean.startsWith('01')) {
      clean = '254' + clean.substring(1);
    } else if (clean.startsWith('7') || clean.startsWith('1')) {
      clean = '254' + clean;
    }
    return clean;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    setPhoneRaw(e.target.value);
  };

  const handlePay = async () => {
    const formattedPhone = formatPhone(phoneRaw);
    
    if (formattedPhone.length !== 12 || !formattedPhone.startsWith('254')) {
      setError('Please enter a valid Kenyan phone number (e.g. 0712345678)');
      return;
    }

    setStatus('INITIATING');
    setError(null);

    try {
      const res = await fetch('/api/mpesa/stkpush', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: formattedPhone, amount })
      });

      const data = await res.json();

      if (data.success && data.checkoutRequestId) {
        setCheckoutId(data.checkoutRequestId);
        setStatus('POLLING');
      } else {
        setStatus('FAILED');
        setError(data.error || 'Failed to initiate payment.');
      }
    } catch (err: any) {
      setStatus('FAILED');
      setError('Network error. Please try again.');
    }
  };

  // Polling Effect
  useEffect(() => {
    if (status !== 'POLLING' || !checkoutId) return;

    let pollCount = 0;
    const maxPolls = 60; // 60 seconds timeout

    const interval = setInterval(async () => {
      try {
        const res = await fetch(`/api/mpesa/status?checkoutRequestId=${checkoutId}`);
        if (res.ok) {
          const data = await res.json();
          
          if (data.status === 'SUCCESS') {
            setStatus('SUCCESS');
            setReceiptMsg(data.receiptNumber || 'Transaction Complete');
            clearInterval(interval);
            if (onSuccess) setTimeout(() => onSuccess(data.receiptNumber), 2000);
          } else if (data.status === 'FAILED') {
            setStatus('FAILED');
            setError(data.errorDescription || 'Transaction cancelled or failed.');
            clearInterval(interval);
          }
        }
      } catch (e) {
        // Ignore fetch errors during polling, might just be a network blip
      }

      pollCount++;
      if (pollCount >= maxPolls) {
        setStatus('FAILED');
        setError('Payment request timed out. Please try again.');
        clearInterval(interval);
      }
    }, 2000); // Poll every 2 seconds

    return () => clearInterval(interval);
  }, [status, checkoutId, onSuccess]);

  if (status === 'POLLING') {
    return (
      <div className="mpesa-status-overlay">
        <div className="pulse-ring">
          <Smartphone size={32} className="status-icon" strokeWidth={1.5} />
        </div>
        <h3 className="status-title">Check your phone</h3>
        <p className="status-desc">
          We've sent an M-Pesa prompt to <strong>+{formatPhone(phoneRaw)}</strong>. Enter your PIN to confirm payment of KES {amount}.
        </p>
      </div>
    );
  }

  if (status === 'SUCCESS') {
    return (
      <div className="mpesa-status-overlay">
        <div style={{ marginBottom: '16px' }}>
          <CheckCircle2 size={48} className="status-icon" strokeWidth={1.5} />
        </div>
        <h3 className="status-title">Payment Received</h3>
        <p className="status-desc">Receipt: {receiptMsg}</p>
      </div>
    );
  }

  if (status === 'FAILED' && error) {
    return (
      <div className="mpesa-status-overlay">
        <div style={{ marginBottom: '16px' }}>
          <XCircle size={48} className="status-icon error" strokeWidth={1.5} />
        </div>
        <h3 className="status-title">Payment Failed</h3>
        <p className="status-desc">{error}</p>
        <button className="status-action-btn" onClick={() => setStatus('IDLE')}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="mpesa-checkout-container">
      <div className="mpesa-input-group">
        <label className="mpesa-label">M-Pesa Number</label>
        <div className="mpesa-input-wrapper">
          <Smartphone size={18} className="mpesa-prefix" />
          <input
            type="tel"
            className={`mpesa-input ${error ? 'is-invalid' : ''}`}
            placeholder="07XX XXX XXX"
            value={phoneRaw}
            onChange={handlePhoneChange}
            disabled={status === 'INITIATING'}
            autoComplete="tel"
          />
        </div>
        {error && <span className="mpesa-error-text">{error}</span>}
      </div>

      <button 
        className="mpesa-pay-btn"
        onClick={handlePay}
        disabled={status === 'INITIATING' || !phoneRaw}
      >
        {status === 'INITIATING' ? (
          <>
            <Loader2 size={18} className="spin" />
            Connecting to Safaricom...
          </>
        ) : (
          `Pay KES ${amount}`
        )}
      </button>

      {onCancel && (
        <button 
          className="btn-ghost" 
          onClick={onCancel}
          style={{ width: '100%', marginTop: '8px', padding: '12px' }}
        >
          Cancel
        </button>
      )}
    </div>
  );
}
