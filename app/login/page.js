'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';
import { api } from '@/lib/api';
import { useAuthStore } from '@/lib/store';
import Layout from '@/components/Layout';

export default function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const { login } = useAuthStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!formData.email || !formData.password) {
      setError('请填写邮箱和密码');
      return;
    }

    setIsLoading(true);
    try {
      const data = await api.login(formData.email, formData.password);
      login(data.user, data.token);
      router.push('/');
    } catch (err) {
      setError(err.message || '登录失败');
    }
    setIsLoading(false);
  };

  return (
    <Layout>
      <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center fade-in">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-accent-purple to-accent-cyan rounded-2xl 
                          flex items-center justify-center mx-auto mb-4 shadow-lg shadow-accent-purple/20">
              <span className="text-3xl">🔮</span>
            </div>
            <h1 className="text-2xl font-bold mb-2">欢迎回来</h1>
            <p className="text-gray-400">登录以继续探索世界的秘密</p>
          </div>

          <div className="bg-mystic-800 border border-mystic-600 rounded-2xl p-8">
            {error && (
              <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400 text-sm">
                {error}
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-2">邮箱</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full bg-mystic-900 border border-mystic-600 rounded-lg py-3 pl-10 pr-4
                             focus:outline-none focus:border-accent-purple transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">密码</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="输入密码"
                    className="w-full bg-mystic-900 border border-mystic-600 rounded-lg py-3 pl-10 pr-12
                             focus:outline-none focus:border-accent-purple transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-accent-purple to-purple-600 hover:from-purple-600 
                         hover:to-purple-700 text-white font-medium py-3 rounded-lg transition-all
                         disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : '登录'}
              </button>
            </form>

            <div className="mt-6 text-center text-sm">
              <span className="text-gray-400">还没有账号？</span>
              <Link href="/register" className="text-accent-purple hover:text-purple-400 ml-1 font-medium">
                立即注册
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
