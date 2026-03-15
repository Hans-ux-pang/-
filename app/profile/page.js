'use client';

import Link from 'next/link';
import { User, FileText, MessageCircle, Heart, Settings } from 'lucide-react';
import { useAuthStore } from '@/lib/store';
import Layout from '@/components/Layout';

export default function Profile() {
  const { user, isAuthenticated, logout } = useAuthStore();

  if (!isAuthenticated) {
    return (
      <Layout>
        <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center">
          <div className="text-center">
            <User className="mx-auto mb-4 text-gray-500" size={48} />
            <h2 className="text-xl font-bold mb-2">请先登录</h2>
            <p className="text-gray-400 mb-4">登录后查看个人中心</p>
            <Link href="/login" className="px-6 py-2 bg-accent-purple hover:bg-purple-600 rounded-lg transition-colors">
              去登录
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="fade-in">
        <div className="bg-mystic-800 border border-mystic-600 rounded-xl p-8 mb-6">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <div className="w-24 h-24 bg-gradient-to-br from-accent-purple via-accent-cyan to-accent-purple 
                          rounded-full flex items-center justify-center text-3xl font-bold shadow-lg
                          shadow-accent-purple/20">
              {user?.username?.[0]?.toUpperCase() || '?'}
            </div>

            <div className="flex-1 text-center md:text-left">
              <h1 className="text-2xl font-bold mb-2">{user?.username}</h1>
              <p className="text-gray-400 mb-4">{user?.email}</p>
              <p className="text-gray-500 text-sm mb-4">
                这个人很神秘，什么都没有写...
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <button 
                onClick={logout}
                className="flex items-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 
                         text-red-400 rounded-lg transition-colors text-sm"
              >
                <Settings size={16} />
                退出登录
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-mystic-800 border border-mystic-600 rounded-xl p-5 text-center">
            <FileText className="mx-auto mb-2 text-accent-purple" size={24} />
            <p className="text-2xl font-bold">0</p>
            <p className="text-sm text-gray-500">发布帖子</p>
          </div>
          <div className="bg-mystic-800 border border-mystic-600 rounded-xl p-5 text-center">
            <MessageCircle className="mx-auto mb-2 text-accent-cyan" size={24} />
            <p className="text-2xl font-bold">0</p>
            <p className="text-sm text-gray-500">评论</p>
          </div>
          <div className="bg-mystic-800 border border-mystic-600 rounded-xl p-5 text-center">
            <Heart className="mx-auto mb-2 text-accent-gold" size={24} />
            <p className="text-2xl font-bold">0</p>
            <p className="text-sm text-gray-500">获赞</p>
          </div>
          <div className="bg-mystic-800 border border-mystic-600 rounded-xl p-5 text-center">
            <User className="mx-auto mb-2 text-green-500" size={24} />
            <p className="text-2xl font-bold">1</p>
            <p className="text-sm text-gray-500">在线天数</p>
          </div>
        </div>

        <div className="bg-mystic-800 border border-mystic-600 rounded-xl">
          <div className="flex border-b border-mystic-600">
            <button className="px-6 py-4 border-b-2 border-accent-purple text-accent-purple font-medium">
              我的帖子
            </button>
          </div>
          <div className="p-8 text-center text-gray-500">
            <FileText className="mx-auto mb-4 opacity-50" size={48} />
            <p>还没有发布任何内容</p>
            <Link href="/create" className="inline-block mt-4 px-6 py-2 bg-accent-purple hover:bg-purple-600 rounded-lg transition-colors">
              发布第一篇帖子
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
