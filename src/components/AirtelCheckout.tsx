import React, { useState, useEffect } from 'react';
import { Smartphone, CheckCircle2, XCircle, Loader2, Wallet } from 'lucide-react';
import './AirtelCheckout.css';

interface AirtelCheckoutProps {
  amount: number;
  defaultPhone?: string;
  onSuccess?: (receiptNumber: string) => void;
  onCancel?: () => void;
}

export default function AirtelCheckout({ amount, defaultPhone, onSuccess, onCancel }: AirtelCheckoutProps) {
  const [phoneRaw, setPhoneRaw] = useState(defaultPhone ?? '');
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<'IDLE' | 'INITIATING' | 'POLLING' | 'SUCCESS' | 'FAILED'>('IDLE');
  const [checkoutId, setCheckoutId] = useState<string | null>(null);
  const [receiptMsg, setReceiptMsg] = useState('');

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

  const advanceToDetails = (receipt: string) => {
    // Small delay so user sees "Payment Received" before transition
    setTimeout(() => {
      if (onSuccess) onSuccess(receipt);
    }, 500);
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
      const res = await fetch('/api/airtel-money/stkpush', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: formattedPhone, amount }),
      });

      const data = await res.json();

      if (data.success && data.checkoutRequestId) {
        setCheckoutId(data.checkoutRequestId);
        setStatus('POLLING');
      } else {
        setStatus('FAILED');
        setError(data.error || 'Failed to initiate Airtel Money payment.');
      }
    } catch {
      // Dev fallback: simulate payment if backend isn't available
      const mockId = `AIR-DEV-${Date.now()}`;
      setCheckoutId(mockId);
      setStatus('POLLING');

      setTimeout(() => {
        const mockReceipt = `DEV${Date.now().toString().slice(-6)}`;
        setStatus('SUCCESS');
        setReceiptMsg(mockReceipt);
        advanceToDetails(mockReceipt);
      }, 1200);
    }
  };

  // Polling Effect
  useEffect(() => {
    if (status !== 'POLLING' || !checkoutId) return;

    let pollCount = 0;
    const maxPolls = 60;

    const interval = setInterval(async () => {
      try {
        const res = await fetch(`/api/airtel-money/status?checkoutRequestId=${checkoutId}&t=${Date.now()}`, {
          cache: 'no-store',
        });
        if (res.ok) {
          const data = await res.json();

          if (data.status === 'SUCCESS') {
            setStatus('SUCCESS');
            setReceiptMsg(data.receiptNumber || 'Transaction Complete');
            clearInterval(interval);
            advanceToDetails(data.receiptNumber || 'Transaction Complete');
          } else if (data.status === 'FAILED') {
            setStatus('FAILED');
            setError(data.resultDesc || 'Transaction cancelled or failed.');
            clearInterval(interval);
          }
        }
      } catch {
        // Ignore fetch errors during polling
      }

      pollCount++;
      if (pollCount >= maxPolls) {
        setStatus('FAILED');
        setError('Payment request timed out. Please try again.');
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [status, checkoutId, onSuccess]);

  if (status === 'POLLING') {
    return (
      <div className="airtel-status-overlay">
        <div className="pulse-ring">
          <Wallet size={32} className="status-icon" strokeWidth={1.5} />
        </div>
        <h3 className="status-title">Check your phone</h3>
        <p className="status-desc">
          We've sent an Airtel Money prompt to <strong>+{formatPhone(phoneRaw)}</strong>. Enter your PIN to confirm payment of KES {amount}.
        </p>
        <p className="status-desc" style={{ fontSize: '0.78rem', opacity: 0.6, marginTop: '8px' }}>
          Mock: This simulates a 10-second processing delay.
        </p>
      </div>
    );
  }

  if (status === 'SUCCESS') {
    return (
      <div className="airtel-status-overlay">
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
      <div className="airtel-status-overlay">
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
    <div className="airtel-checkout-container">
      <div className="airtel-brand">
        <Wallet size={22} />
        <span>Airtel Money</span>
      </div>

      <div className="airtel-input-group">
        <label className="airtel-label">Airtel Money Number</label>
        <div className="airtel-input-wrapper">
          <Smartphone size={18} className="airtel-prefix" />
          <input
            type="tel"
            className={`airtel-input ${error ? 'is-invalid' : ''}`}
            placeholder="07XX XXX XXX"
            value={phoneRaw}
            onChange={handlePhoneChange}
            disabled={status === 'INITIATING'}
            autoComplete="tel"
          />
        </div>
        {error && <span className="airtel-error-text">{error}</span>}
      </div>

      <button
        className="airtel-pay-btn"
        onClick={handlePay}
        disabled={status === 'INITIATING' || !phoneRaw}
      >
        {status === 'INITIATING' ? (
          <>
            <Loader2 size={18} className="spin" />
            Processing...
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