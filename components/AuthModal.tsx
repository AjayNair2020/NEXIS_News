
import React, { useState } from 'react';
import { RACIRole, User, SubscriptionTier } from '../types';

interface AuthModalProps {
  onLogin: (user: User) => void;
  onClose: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ onLogin, onClose }) => {
  const [step, setStep] = useState<'auth' | 'tier' | 'payment'>('auth');
  const [selectedTier, setSelectedTier] = useState<SubscriptionTier>('Pro');
  const [selectedPayment, setSelectedPayment] = useState<'Stripe' | 'PayPal' | 'ApplePay' | 'GooglePay'>('Stripe');
  const [isProcessing, setIsProcessing] = useState(false);
  const [tempUser, setTempUser] = useState<Partial<User> | null>(null);

  const tiers = [
    { 
      id: 'Basic' as SubscriptionTier, 
      price: '$49', 
      desc: 'Individual Planners',
      features: ['Standard News Feed', 'Basic AI Summaries', '2 Regional Forecasts/mo'] 
    },
    { 
      id: 'Pro' as SubscriptionTier, 
      price: '$149', 
      desc: 'Industry Professionals',
      features: ['Real-time Intel Feed', 'Unlimited AI Analysis', 'AEC Strategic Tools', 'RACI Protocol Access'],
      recommended: true
    },
    { 
      id: 'Enterprise' as SubscriptionTier, 
      price: 'Custom', 
      desc: 'Municipalities & Large Firms',
      features: ['Full White-label Portal', 'Custom Data API', 'Direct Editor Line', 'SLA Support'] 
    }
  ];

  const handleSSOLogin = (provider: string) => {
    // Stage 1: Identity Verification
    const mockUser: Partial<User> = {
      id: 'usr-' + Math.random().toString(36).substr(2, 9),
      name: 'Alexander Nexis',
      email: 'alexander@nexis-media.com',
      role: 'Accountable',
      avatar: 'https://i.pravatar.cc/150?u=alex'
    };
    setTempUser(mockUser);
    setStep('tier');
  };

  const handlePayment = () => {
    setIsProcessing(true);
    // Simulate Payment Gateway Handshake
    setTimeout(() => {
      if (tempUser) {
        const finalUser: User = {
          ...tempUser as User,
          subscription: {
            tier: selectedTier,
            status: 'active',
            paymentMethod: selectedPayment
          }
        };
        onLogin(finalUser);
      }
      setIsProcessing(false);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-md" onClick={onClose} />
      
      <div className={`relative bg-white w-full ${step === 'tier' ? 'max-w-4xl' : 'max-w-md'} rounded-[2.5rem] shadow-2xl overflow-hidden transition-all duration-500 animate-in fade-in zoom-in`}>
        
        {/* Step 1: Authentication */}
        {step === 'auth' && (
          <div className="p-10 flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center mb-8 shadow-xl shadow-indigo-200">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            
            <h2 className="text-3xl font-serif font-bold text-slate-900 mb-2">Partner Access</h2>
            <p className="text-slate-500 text-sm mb-10 px-4">
              Authorized registration for Nexis Media Content Editors and Industry Partners.
            </p>

            <div className="w-full space-y-4">
              <button 
                onClick={() => handleSSOLogin('Google')}
                className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 transition-colors group"
              >
                <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" className="w-5 h-5" alt="Google" />
                <span className="font-bold text-slate-700">Continue with Google Identity</span>
              </button>

              <button 
                onClick={() => handleSSOLogin('LinkedIn')}
                className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-[#0077b5] rounded-2xl hover:bg-[#00669c] transition-colors shadow-lg shadow-blue-100"
              >
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
                <span className="font-bold text-white">Industry Verified OAuth</span>
              </button>
            </div>
            
            <button onClick={onClose} className="mt-8 text-xs font-bold text-slate-400 hover:text-slate-600 uppercase tracking-widest">Cancel Registration</button>
          </div>
        )}

        {/* Step 2: Tier Selection */}
        {step === 'tier' && (
          <div className="p-8 md:p-12">
            <div className="text-center mb-10">
              <span className="text-indigo-600 font-black text-[10px] uppercase tracking-[0.3em] mb-2 block">Step 2 / 3</span>
              <h2 className="text-3xl font-serif font-bold text-slate-900">Choose Your Industry Tier</h2>
              <p className="text-slate-500 mt-2">Tailored intelligence models for the AEC and Planning sectors.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {tiers.map((t) => (
                <div 
                  key={t.id}
                  onClick={() => setSelectedTier(t.id)}
                  className={`relative p-6 rounded-3xl border-2 transition-all cursor-pointer hover:shadow-xl ${
                    selectedTier === t.id 
                      ? 'border-indigo-600 bg-indigo-50/30' 
                      : 'border-slate-100 bg-white hover:border-indigo-200'
                  }`}
                >
                  {t.recommended && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[8px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
                      Recommended
                    </span>
                  )}
                  <h3 className="text-lg font-bold text-slate-900 mb-1">{t.id}</h3>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-4">{t.desc}</p>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-3xl font-black text-slate-900">{t.price}</span>
                    <span className="text-xs text-slate-400 font-medium">/month</span>
                  </div>
                  <ul className="space-y-3">
                    {t.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                        <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center">
              <button onClick={() => setStep('auth')} className="text-sm font-bold text-slate-400 hover:text-slate-600">Back</button>
              <button 
                onClick={() => setStep('payment')}
                className="px-10 py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-indigo-700 transition shadow-lg shadow-indigo-100"
              >
                Proceed to Payment
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Payment Gateway */}
        {step === 'payment' && (
          <div className="p-10 flex flex-col">
            <div className="text-center mb-10">
              <span className="text-indigo-600 font-black text-[10px] uppercase tracking-[0.3em] mb-2 block">Final Step</span>
              <h2 className="text-3xl font-serif font-bold text-slate-900">Secure Checkout</h2>
              <div className="mt-4 inline-flex items-center gap-3 bg-slate-50 px-4 py-2 rounded-2xl border border-slate-100">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Plan:</span>
                <span className="text-sm font-black text-indigo-600">{selectedTier} Tier</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-10">
              {[
                { id: 'Stripe', label: 'Credit Card', icon: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg' },
                { id: 'PayPal', label: 'PayPal', icon: 'https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg' },
                { id: 'ApplePay', label: 'Apple Pay', icon: 'https://upload.wikimedia.org/wikipedia/commons/b/b0/Apple_Pay_logo.svg' },
                { id: 'GooglePay', label: 'Google Pay', icon: 'https://upload.wikimedia.org/wikipedia/commons/f/f2/Google_Pay_Logo.svg' }
              ].map((gate) => (
                <button
                  key={gate.id}
                  onClick={() => setSelectedPayment(gate.id as any)}
                  className={`flex flex-col items-center justify-center p-6 border-2 rounded-3xl transition-all ${
                    selectedPayment === gate.id 
                      ? 'border-indigo-600 bg-indigo-50/50 shadow-md' 
                      : 'border-slate-100 bg-white hover:border-slate-200'
                  }`}
                >
                  <img src={gate.icon} className="h-6 w-auto mb-3 grayscale opacity-60 group-hover:grayscale-0" alt={gate.label} />
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">{gate.label}</span>
                </button>
              ))}
            </div>

            <div className="space-y-4">
              <button 
                onClick={handlePayment}
                disabled={isProcessing}
                className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-xs hover:bg-slate-800 transition shadow-xl flex items-center justify-center gap-3 disabled:bg-slate-700"
              >
                {isProcessing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-slate-500 border-t-white rounded-full animate-spin"></div>
                    Securing Transaction...
                  </>
                ) : (
                  `Pay with ${selectedPayment}`
                )}
              </button>
              <button onClick={() => setStep('tier')} className="w-full text-xs font-bold text-slate-400 hover:text-slate-600 text-center uppercase tracking-widest">Change Plan</button>
            </div>

            <div className="mt-8 flex items-center justify-center gap-4 border-t border-slate-50 pt-8">
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-3 opacity-30" alt="" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-6 opacity-30" alt="" />
              <div className="h-4 w-px bg-slate-200"></div>
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-slate-300" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>
                <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">AES-256 Encrypted</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthModal;
