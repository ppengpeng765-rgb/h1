import React, { useState } from 'react';
import { authService } from '../services/authService';
import { UserProfile } from '../types';
import { User, Lock, ArrowRight, BookOpen, Eye, EyeOff } from 'lucide-react';

interface AuthModalProps {
  onLoginSuccess: (user: UserProfile) => void;
  onGuestAccess: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ onLoginSuccess, onGuestAccess }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (username.length > 20) {
      setError("Username must be 20 characters or less.");
      return;
    }

    if (isRegistering) {
      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
      const result = authService.register(username, password);
      if ('error' in result) {
        setError(result.error);
      } else {
        onLoginSuccess(result);
      }
    } else {
      const user = authService.login(username, password);
      if (user) {
        onLoginSuccess(user);
      } else {
        setError('Invalid username or password');
      }
    }
  };

  const toggleMode = (mode: 'login' | 'register') => {
    setIsRegistering(mode === 'register');
    setError('');
    setConfirmPassword('');
    setPassword('');
  };

  return (
    <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="bg-blue-600 p-8 text-center text-white">
          <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-md">
            <BookOpen className="text-white" size={32} />
          </div>
          <h2 className="text-3xl font-bold mb-2">IntelliNotes</h2>
          <p className="text-blue-100 text-sm">Your Personal Programming Language Companion</p>
        </div>

        <div className="p-8">
            <div className="flex justify-center mb-6 bg-gray-100 p-1 rounded-xl">
                <button 
                    onClick={() => toggleMode('login')}
                    className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${!isRegistering ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    Log In
                </button>
                <button 
                    onClick={() => toggleMode('register')}
                    className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${isRegistering ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    Sign Up
                </button>
            </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 ml-1">Username</label>
              <div className="relative group">
                <User className="absolute left-3 top-3 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                <input
                  type="text"
                  required
                  maxLength={20}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-medium text-gray-800"
                  placeholder="Max 20 characters"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 ml-1">Password</label>
              <div className="relative group">
                <Lock className="absolute left-3 top-3 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-medium text-gray-800"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 focus:outline-none"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {isRegistering && (
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 ml-1">Confirm Password</label>
                <div className="relative group">
                  <Lock className="absolute left-3 top-3 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full pl-10 pr-12 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-medium text-gray-800"
                    placeholder="Re-enter your password"
                  />
                </div>
              </div>
            )}

            {error && (
              <div className="text-red-500 text-xs font-medium bg-red-50 p-3 rounded-lg text-center border border-red-100">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 shadow-lg shadow-blue-200"
            >
              {isRegistering ? 'Create Account' : 'Welcome Back'}
              <ArrowRight size={20} />
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-100 text-center">
            <p className="text-gray-500 text-sm mb-3">Just browsing?</p>
            <button 
                onClick={onGuestAccess}
                className="text-gray-600 hover:text-blue-600 font-medium text-sm hover:underline flex items-center justify-center gap-1 mx-auto"
            >
                Continue as Guest (Read Only)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;