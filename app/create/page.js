'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  ArrowLeft, Send, AlertTriangle, Info, CheckCircle
} from 'lucide-react';
import { api } from '@/lib/api';
import { useAuthStore } from '@/lib/store';
import Layout from '@/components/Layout';

export default function CreatePost() {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'general',
    tags: [],
    tagInput: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();

  const categories = [
    { id: 'general', name: '综合讨论', icon: '💬' },
    { id: 'mystery', name: '未解之谜', icon: '🔮' },
    { id: 'conspiracy', name: '阴谋论', icon: '🕵️' },
    { id: 'supernatural', name: '超自然', icon: '👻' },
    { id: 'ancient', name: '古代文明', icon: '🏛️' },
    { id: 'alien', name: '外星生命', icon: '👽' },
    { id: 'paranormal', name: '灵异事件', icon: '🌙' },
    { id: 'secret', name: '机密档案', icon: '📁' },
  ];

  const handleAddTag = (e) => {
    if (e.key === 'Enter' && formData.tagInput.trim()) {
      e.preventDefault();
      if (formData.tags.length >= 5) return;
      if (!formData.tags.includes(formData.tagInput.trim())) {
        setFormData({
          ...formData,
          tags: [...formData.tags, formData.tagInput.trim()],
          tagInput: '',
        });
      }
    }
  };

  const removeTag = (tagToRemove) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter(tag => tag !== tagToRemove),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.title.trim() || !formData.content.trim()) {
      setError('请填写标题和内容');
      return;
    }

    setIsLoading(true);
    try {
      const data = await api.createPost({
        title: formData.title,
        content: formData.content,
        category: formData.category,
        tags: formData.tags,
      });
      
      if (data.moderation?.approved) {
        router.push('/');
      } else {
        setError(`发布被拒绝: ${data.moderation?.message}`);
      }
    } catch (err) {
      setError(err.message || '发布失败');
    }
    setIsLoading(false);
  };

  if (!isAuthenticated) {
    return (
      <Layout>
        <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center">
          <div className="text-center">
            <AlertTriangle className="mx-auto mb-4 text-accent-gold" size={48} />
            <h2 className="text-xl font-bold mb-2">需要登录</h2>
            <p className="text-gray-400 mb-4">请先登录后再发布内容</p>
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
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => router.back()} className="p-2 hover:bg-mystic-700 rounded-lg transition-colors">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-bold">发布新话题</h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-mystic-800 border border-mystic-600 rounded-xl p-6">
              {error && (
                <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400 text-sm">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">选择分类</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-mystic-900 border border-mystic-600 rounded-lg py-3 px-4
                             focus:outline-none focus:border-accent-purple transition-all"
                  >
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>
                        {cat.icon} {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    标题 <span className="text-gray-500">({formData.title.length}/200)</span>
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="用一句话概括你的话题..."
                    maxLength={200}
                    className="w-full bg-mystic-900 border border-mystic-600 rounded-lg py-3 px-4
                             focus:outline-none focus:border-accent-purple transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">内容</label>
                  <textarea
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    placeholder="详细描述你想分享的秘密..."
                    rows={12}
                    className="w-full bg-mystic-900 border border-mystic-600 rounded-lg py-3 px-4
                             focus:outline-none focus:border-accent-purple transition-all resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    标签 <span className="text-gray-500">(按回车添加，最多5个)</span>
                  </label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {formData.tags.map(tag => (
                      <span 
                        key={tag}
                        className="flex items-center gap-1 px-3 py-1 bg-accent-purple/20 
                                 text-accent-purple rounded-full text-sm"
                      >
                        #{tag}
                        <button type="button" onClick={() => removeTag(tag)} className="hover:text-white">×</button>
                      </span>
                    ))}
                  </div>
                  <input
                    type="text"
                    value={formData.tagInput}
                    onChange={(e) => setFormData({ ...formData, tagInput: e.target.value })}
                    onKeyDown={handleAddTag}
                    placeholder="添加标签..."
                    className="w-full bg-mystic-900 border border-mystic-600 rounded-lg py-3 px-4
                             focus:outline-none focus:border-accent-purple transition-all"
                  />
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-mystic-600">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="flex items-center gap-2 px-6 py-3 bg-accent-purple hover:bg-purple-600 
                             rounded-lg font-medium transition-colors disabled:opacity-50"
                  >
                    {isLoading ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : <Send size={18} />}
                    发布
                  </button>
                  <button type="button" onClick={() => router.back()} className="px-6 py-3 hover:bg-mystic-700 rounded-lg transition-colors">
                    取消
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-mystic-800 border border-mystic-600 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <Info className="text-accent-cyan" size={20} />
                <h3 className="font-medium">发布指南</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• 标题要简洁明了</li>
                <li>• 内容要有实质信息</li>
                <li>• 选择合适的分类</li>
                <li>• 添加相关标签便于搜索</li>
              </ul>
            </div>

            <div className="bg-mystic-800 border border-mystic-600 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="text-accent-gold" size={20} />
                <h3 className="font-medium">内容规范</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• 禁止发布违法违规内容</li>
                <li>• 禁止人身攻击和骚扰</li>
                <li>• 禁止发布虚假信息</li>
                <li>• 尊重他人隐私</li>
              </ul>
            </div>

            <div className="bg-mystic-800 border border-mystic-600 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle className="text-green-500" size={20} />
                <h3 className="font-medium">审核说明</h3>
              </div>
              <p className="text-sm text-gray-400">
                发布的内容将通过自动审核系统检测，违规内容将被拦截。
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
