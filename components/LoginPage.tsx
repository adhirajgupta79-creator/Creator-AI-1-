
import React, { useState } from 'react';
import { User } from '../types';

interface LoginPageProps {
  onLogin: (user?: User) => void;
}

type AuthMethod = 'email' | 'mobile';

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [authMethod, setAuthMethod] = useState<AuthMethod>('email');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [mobile, setMobile] = useState('');
  const [error, setError] = useState<string | null>(null);

  const performLogin = (userProfile: User) => {
    // Instant login for preview, no delay
    onLogin(userProfile);
  };

  const handleEmailLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
        setError("Please fill in all fields");
        return;
    }
    
    performLogin({
        id: 'user-' + Date.now(),
        name: username,
        email: username.includes('@') ? username : `${username.toLowerCase().replace(/\s/g, '')}@example.com`,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(username)}&background=random`
    });
  };

  const handleMobileLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (mobile.length < 10) {
        setError("Please enter a valid mobile number");
        return;
    }

    performLogin({
        id: 'mobile-' + Date.now(),
        name: `User ${mobile.slice(-4)}`,
        email: `+${mobile}`,
        avatar: `https://ui-avatars.com/api/?name=${mobile.slice(-2)}&background=random`
    });
  };

  const handleGoogleLogin = () => {
    performLogin({
        id: 'google-' + Date.now(),
        name: 'Demo User',
        email: 'user@example.com',
        avatar: 'https://lh3.googleusercontent.com/a/default-user=s96-c'
    });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gpt-main transition-colors duration-200 p-4 font-sans text-white">
      <div className="w-full max-w-md bg-gpt-sidebar rounded-2xl shadow-2xl border-none overflow-hidden relative">
        
        <div className="h-1.5 w-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>

        <div className="p-8 pb-6 flex flex-col items-center">
          <div className="h-16 w-16 rounded-full overflow-hidden mb-4 shadow-lg ring-2 ring-gray-700 bg-[#212121] flex items-center justify-center text-white">
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
            </svg>
          </div>

          <h1 className="text-2xl font-bold text-white tracking-tight">Welcome Back</h1>
          <p className="text-gray-400 text-sm mt-1">
            Sign in to continue to CREATOR
          </p>
        </div>

        <div className="px-8 mb-6">
            <div className="flex p-1 bg-gpt-input rounded-xl">
                <button
                    onClick={() => { setAuthMethod('email'); setError(null); }}
                    className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                        authMethod === 'email' 
                        ? 'bg-gpt-hover text-white shadow-sm' 
                        : 'text-gray-400 hover:text-gray-200'
                    }`}
                >
                    Account
                </button>
                <button
                    onClick={() => { setAuthMethod('mobile'); setError(null); }}
                    className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                        authMethod === 'mobile' 
                        ? 'bg-gpt-hover text-white shadow-sm' 
                        : 'text-gray-400 hover:text-gray-200'
                    }`}
                >
                    Mobile
                </button>
            </div>
        </div>

        <div className="px-8 pb-8">
            {authMethod === 'email' ? (
                <form onSubmit={handleEmailLogin} className="space-y-4">
                    <div className="space-y-4">
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                                    <path d="M10 8a3 3 0 100-6 3 3 0 000 6zM3.465 14.493a1.256 1.256 0 011.686-1.626c.455.137.84.516.946.992.42 1.884 2.105 3.142 4.02 3.142 1.91 0 3.593-1.256 4.015-3.138.106-.477.492-.857.948-.995a1.256 1.256 0 011.683 1.626 7.493 7.493 0 01-13.3 0z" />
                                </svg>
                            </span>
                            <input 
                                type="text" 
                                placeholder="Username or Email"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-gpt-input border border-gray-700 rounded-xl py-3 pl-10 pr-4 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                            />
                        </div>
                        <div className="relative">
                             <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                                    <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
                                </svg>
                            </span>
                            <input 
                                type="password" 
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-gpt-input border border-gray-700 rounded-xl py-3 pl-10 pr-4 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-white text-black font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity flex justify-center items-center"
                    >
                        Sign In
                    </button>
                </form>
            ) : (
                 <form onSubmit={handleMobileLogin} className="space-y-4">
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                                <path fillRule="evenodd" d="M2 3.5A1.5 1.5 0 013.5 2h1.148a1.5 1.5 0 011.465 1.175l.716 3.223a1.5 1.5 0 01-1.052 1.767l-.933.267c-.41.117-.643.555-.48.95a11.542 11.542 0 006.254 6.254c.395.163.833-.07.95-.48l.267-.933a1.5 1.5 0 011.767-1.052l3.223.716A1.5 1.5 0 0117.5 15.352V16.5a1.5 1.5 0 01-1.5 1.5H15c-1.149 0-2.263-.15-3.326-.43A13.022 13.022 0 012.43 8.326 13.019 13.019 0 012 5V3.5z" clipRule="evenodd" />
                            </svg>
                        </span>
                        <input 
                            type="tel" 
                            placeholder="Mobile Number"
                            value={mobile}
                            onChange={(e) => {
                                const val = e.target.value.replace(/\D/g, '');
                                if (val.length <= 15) setMobile(val);
                            }}
                            className="w-full bg-gpt-input border border-gray-700 rounded-xl py-3 pl-10 pr-4 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
                        />
                    </div>
                    
                    <button
                        type="submit"
                        className="w-full bg-white text-black font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity flex justify-center items-center"
                    >
                        Continue
                    </button>
                    <p className="text-[10px] text-center text-gray-500">
                        We will send a one-time password to this mobile number.
                    </p>
                </form>
            )}

            {error && (
                <div className="mt-3 text-center">
                    <p className="text-xs text-red-500 font-medium">{error}</p>
                </div>
            )}

            <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-700"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-gpt-sidebar text-gray-400 text-xs uppercase tracking-wide">Or continue with</span>
                </div>
            </div>

            <button
                onClick={handleGoogleLogin}
                className="w-full flex items-center justify-center gap-3 bg-[#2F2F2F] text-white border border-gray-600 hover:bg-gray-600 px-4 py-3 rounded-xl transition-all duration-200 shadow-sm font-medium text-sm"
            >
                <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
                <span>Google</span>
            </button>
        </div>
      </div>
    </div>
  );
};
