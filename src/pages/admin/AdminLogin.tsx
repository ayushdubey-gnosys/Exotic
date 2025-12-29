import React, { useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useNavigate } from 'react-router-dom';
import { Loader2, Shield, Lock, Mail } from 'lucide-react';

const AdminLogin: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    // Check role
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', data.session.user.id)
      .single();

    if (profile?.role === 'ADMIN' || profile?.role === 'STORE_MANAGER') {
      // PublicOnlyRoute will handle redirect to dashboard
      navigate('/admin/dashboard');
    } else {
      setError('Unauthorized access. Admin privileges required.');
      await supabase.auth.signOut();
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-dark via-brand-gray to-brand-dark flex items-center justify-center px-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-bronze/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(155,118,83,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(155,118,83,0.03)_1px,transparent_1px)] bg-[size:50px_50px] opacity-20"></div>

      <div className="w-full max-w-md relative z-10">
        <div className="bg-black/40 backdrop-blur-xl border border-brand-gold/30 p-10 rounded-3xl shadow-2xl shadow-brand-gold/10">
          {/* Logo/Icon */}
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-gradient-to-br from-brand-gold to-brand-bronze rounded-2xl shadow-lg shadow-brand-gold/50">
              <Shield className="w-12 h-12 text-white" />
            </div>
          </div>

          {/* Title */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold font-cinzel text-white mb-2">Admin Access</h1>
            <p className="text-brand-light-gray text-sm">Warranty Management System</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-500 p-4 rounded-xl mb-6 text-sm flex items-center gap-2">
              <Lock className="w-4 h-4" />
              {error}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="block text-brand-light-gray text-sm font-medium mb-2 flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-gold" />
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="admin@example.com"
                className="w-full bg-black/50 border border-brand-gold/30 rounded-xl p-4 text-white placeholder-gray-600 focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/20 transition-all"
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-brand-light-gray text-sm font-medium mb-2 flex items-center gap-2">
                <Lock className="w-4 h-4 text-brand-gold" />
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full bg-black/50 border border-brand-gold/30 rounded-xl p-4 text-white placeholder-gray-600 focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/20 transition-all"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-brand-gold to-brand-bronze text-white font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-brand-gold/50 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin w-5 h-5"/>
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <Shield className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span>Access Admin Panel</span>
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-gray-500 text-xs">
              Authorized personnel only • Secured by Supabase Auth
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;