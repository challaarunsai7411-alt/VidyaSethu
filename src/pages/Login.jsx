import React, { useState } from 'react';
import { User, Users, Shield, ArrowRight } from 'lucide-react';

const Login = ({ onLogin }) => {
  const [role, setRole] = useState('student');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (phone.length < 10) {
      alert("Please enter a valid 10-digit phone number for offline auth mock.");
      return;
    }
    // Mock login success and pass the role up
    onLogin(role);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg relative overflow-hidden" style={{ minHeight: '100vh', width: '100vw' }}>
      {/* Decorative Blur Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-accent/20 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-purple/20 blur-[100px] pointer-events-none"></div>

      <div className="card glass-card max-w-md w-full p-8 z-10 animate-slide">
        <div className="text-center mb-8 flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center mb-4 shadow-sm">
            <span className="text-white font-bold serif text-2xl">V</span>
          </div>
          <h1 className="text-3xl font-bold serif text-ink">Vidya<span className="text-accent">Setu</span></h1>
          <p className="text-muted text-sm mt-2">Sign in to your dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="form-group mb-0">
            <label className="form-label text-xs uppercase tracking-wider text-muted font-mono mb-2">Select Your Role</label>
            <div className="grid grid-cols-3 gap-2">
              
              <button
                type="button"
                className={`py-3 px-2 rounded-lg border flex flex-col items-center gap-2 transition-all ${role === 'student' ? 'border-accent bg-accent2 text-accent shadow-sm' : 'border-border text-muted hover:bg-bg2'}`}
                onClick={() => setRole('student')}
              >
                <User size={20} />
                <span className="text-xs font-semibold">Student</span>
              </button>
              
              <button
                type="button"
                className={`py-3 px-2 rounded-lg border flex flex-col items-center gap-2 transition-all ${role === 'mentor' ? 'border-purple bg-purple-light text-purple shadow-sm' : 'border-border text-muted hover:bg-bg2'}`}
                style={{ borderColor: role === 'mentor' ? 'var(--purple)' : '', backgroundColor: role === 'mentor' ? 'var(--purple-light)' : '', color: role === 'mentor' ? 'var(--purple)' : '' }}
                onClick={() => setRole('mentor')}
              >
                <Users size={20} />
                <span className="text-xs font-semibold">Mentor</span>
              </button>
              
              <button
                type="button"
                className={`py-3 px-2 rounded-lg border flex flex-col items-center gap-2 transition-all ${role === 'admin' ? 'border-blue bg-blue-light text-blue shadow-sm' : 'border-border text-muted hover:bg-bg2'}`}
                style={{ borderColor: role === 'admin' ? 'var(--blue)' : '', backgroundColor: role === 'admin' ? 'var(--blue-light)' : '', color: role === 'admin' ? 'var(--blue)' : '' }}
                onClick={() => setRole('admin')}
              >
                <Shield size={20} />
                <span className="text-xs font-semibold">NGO Admin</span>
              </button>

            </div>
          </div>

          <div className="form-group mb-0 relative">
            <label className="form-label">Phone Number (OTP Mock)</label>
            <input 
              type="tel" 
              className="form-input bg-white" 
              placeholder="e.g. 9876543210" 
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-full mt-2 py-3 text-base flex justify-center items-center gap-2 shadow-sm">
            Continue to Dashboard <ArrowRight size={18} />
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-muted font-mono">
          Offline App Secured by VidyaSetu Protocol
        </div>
      </div>
    </div>
  );
};

export default Login;
