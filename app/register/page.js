'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Mail, Lock, User, CheckCircle } from 'lucide-react';
import { api } from '@/lib/api';
import Layout from '@/components/Layout';

export default function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.username || !formData.email || !formData.password) {
      setError('请填写所有必填字段');
      return;
    }

    if (formData.password.length < 6) {
      setError('密码至少需要6位');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('两次输入的密码不一致');
      return;
    }

    setIsLoading(true);
    try {
      await api.register(formData.email, formData.username, formData.password);
      router.push('/login');
    } catch (err) {
      setError(err.message || '注册失败');
    }
    setIsLoading(false);
  };

  return (
    <Layout>
      <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center fade-in">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-accent-cyan to-accent-purple rounded-2xl 
                          flex items-center justify-center mx-auto mb-4 shadow-lg shadow-accent-cyan/20">
              <span className="text-3xl">🌟</span>
            </div>
            <h1 className="text-2xl font-bold mb-2">加入我们</h1>
            <p className="text-gray-400">创建账号，开始探索未知的秘密</p>
          </div>

          <div className="bg-mystic-800 border border-mystic-600 rounded-2xl p-8">
            {error && (
              <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-2">用户名</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <input
                    type="text"
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    placeholder="设置一个独特的用户名"
                    className="w-full bg-mystic-900 border border-mystic-600 rounded-lg py-3 pl-10 pr-4
                             focus:outline-none focus:border-accent-purple transition-all"
                  />
                </div>
              </div>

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
                    placeholder="设置密码（至少6位）"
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

              <div>
                <label className="block text-sm font-medium mb-2">确认密码</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    placeholder="再次输入密码"
                    className="w-full bg-mystic-900 border border-mystic-600 rounded-lg py-3 pl-10 pr-4
                             focus:outline-none focus:border-accent-purple transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-accent-cyan to-cyan-600 hover:from-cyan-600 
                         hover:to-cyan-700 text-white font-medium py-3 rounded-lg transition-all
                         disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : '创建账号'}
              </button>
            </form>

            <div className="mt-6 text-center text-sm">
              <span className="text-gray-400">已有账号？</span>
              <Link href="/login" className="text-accent-purple hover:text-purple-400 ml-1 font-medium">
                立即登录
              </Link>
            </div>
          </div>

          <div className="mt-6 space-y-2">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <CheckCircle size={14} className="text-green-500" />
              <span>密码加密存储，保障隐私</span>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
