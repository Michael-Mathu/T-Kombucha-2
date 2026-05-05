import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lock, ArrowRight, Loader2 } from 'lucide-react';
import { useWholesaleAuthStore } from '../store/useWholesaleAuthStore';
import { useNavigate } from 'react-router-dom';
import './WholesaleLoginModal.css';

interface WholesaleLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function WholesaleLoginModal({ isOpen, onClose }: WholesaleLoginModalProps) {
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const login = useWholesaleAuthStore((s) => s.login);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(false);
    setIsLoggingIn(true);

    const success = await login(code);
    
    if (success) {
      onClose();
      navigate('/wholesale');
    } else {
      setError(true);
    }
    setIsLoggingIn(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="modal-overlay">
          <motion.div 
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div 
            className="login-modal frosted"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            <button className="modal-close" onClick={onClose}>
              <X size={20} />
            </button>

            <div className="login-header">
              <div className="lock-circle">
                <Lock size={24} />
              </div>
              <h2>Partner Access</h2>
              <p>Enter your unique partner code to access the wholesale portal.</p>
            </div>

            <form onSubmit={handleSubmit} className="login-form">
              <div className="input-group">
                <input
                  type="text"
                  placeholder="Partner Code"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className={error ? 'error' : ''}
                  autoFocus
                />
                {error && <span className="error-text">Invalid partner code. Try again.</span>}
              </div>

              <button type="submit" className="login-submit" disabled={isLoggingIn || !code}>
                {isLoggingIn ? <Loader2 className="spin" size={20} /> : (
                  <>
                    Sign In
                    <ArrowRight size={20} />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
