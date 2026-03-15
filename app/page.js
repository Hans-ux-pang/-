'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { 
  MessageCircle, Eye, ThumbsUp, Clock, TrendingUp, Sparkles
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { api } from '@/lib/api';
import { useUIStore } from '@/lib/store';
import Layout from '@/components/Layout';

export default function Home() {
  const searchParams = useSearchParams();
  const { searchQuery, setSearchQuery } = useUIStore();
  const [page, setPage] = useState(1);
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const category = searchParams.get('category') || 'all';
  const sort = searchParams.get('sort') || 'new';

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    loadPosts();
  }, [page, category, searchQuery, sort]);

  const loadCategories = async () => {
    try {
      const data = await api.getCategories();
      setCategories(data.categories);
    } catch (error) {
      console.error(error);
    }
  };

  const loadPosts = async () => {
    setIsLoading(true);
    try {
      const data = await api.getPosts(page, 20, category, searchQuery);
      setPosts(data.posts);
    } catch (error) {
      console.error(error);
    }
    setIsLoading(false);
  };

  const getCategoryInfo = (catId) => {
    return categories.find(c => c.id === catId) || { name: '综合', icon: '💬' };
  };

  return (
    <Layout>
      <div className="fade-in">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold">
              {searchQuery ? `搜索结果: "${searchQuery}"` : 
               category !== 'all' ? getCategoryInfo(category).name : 
               '最新讨论'}
            </h1>
            <div className="flex items-center gap-2">
              <Link 
                href="/?sort=new"
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm transition-colors
                         ${sort === 'new' ? 'bg-accent-purple text-white' : 'hover:bg-mystic-700'}`}
              >
                <Clock size={14} />
                最新
              </Link>
              <Link 
                href="/?sort=hot"
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm transition-colors
                         ${sort === 'hot' ? 'bg-accent-purple text-white' : 'hover:bg-mystic-700'}`}
              >
                <TrendingUp size={14} />
                热门
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <Link
              href="/"
              onClick={() => setSearchQuery('')}
              className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors
                       ${category === 'all' && !searchQuery
                         ? 'bg-accent-purple text-white' 
                         : 'bg-mystic-700 hover:bg-mystic-600'}`}
            >
              全部
            </Link>
            {categories.map(cat => (
              <Link
                key={cat.id}
                href={`/?category=${cat.id}`}
                className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors
                         ${category === cat.id 
                           ? 'bg-accent-purple text-white' 
                           : 'bg-mystic-700 hover:bg-mystic-600'}`}
              >
                {cat.icon} {cat.name}
              </Link>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-accent-purple border-t-transparent rounded-full animate-spin" />
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-20">
            <Sparkles className="mx-auto mb-4 text-accent-purple" size={48} />
            <p className="text-gray-500 mb-2">还没有相关讨论</p>
            <p className="text-sm text-gray-600">成为第一个分享秘密的人吧</p>
          </div>
        ) : (
          <div className="space-y-4">
            {posts.map(post => {
              const cat = getCategoryInfo(post.category);
              return (
                <article 
                  key={post.id}
                  className="bg-mystic-800 border border-mystic-600 rounded-xl p-5 
                           hover:border-accent-purple/50 transition-all group"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex flex-col items-center gap-1 min-w-[48px]">
                      <button className="p-1.5 hover:bg-mystic-700 rounded transition-colors 
                                       text-gray-500 hover:text-accent-purple">
                        <ThumbsUp size={18} />
                      </button>
                      <span className="font-bold text-sm">{post.likes}</span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-lg">{cat.icon}</span>
                        <span className="text-xs text-accent-cyan">{cat.name}</span>
                        <span className="text-gray-600">•</span>
                        <span className="text-xs text-gray-500">
                          {formatDistanceToNow(post.created_at * 1000, { 
                            addSuffix: true,
                            locale: zhCN 
                          })}
                        </span>
                      </div>

                      <Link href={`/post/${post.id}`}>
                        <h2 className="text-lg font-semibold mb-2 group-hover:text-accent-purple 
                                     transition-colors line-clamp-2">
                          {post.title}
                        </h2>
                      </Link>

                      <p className="text-gray-400 text-sm line-clamp-2 mb-3">
                        {post.content}
                      </p>

                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <div className="flex items-center gap-1.5">
                          <div className="w-5 h-5 bg-gradient-to-br from-accent-purple to-accent-cyan 
                                        rounded-full flex items-center justify-center text-xs font-bold">
                            {post.username?.[0]?.toUpperCase() || '?'}
                          </div>
                          <span>{post.username}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MessageCircle size={14} />
                          <span>{post.comment_count} 评论</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye size={14} />
                          <span>{post.views} 浏览</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {posts.length > 0 && (
          <div className="flex justify-center gap-2 mt-8">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 bg-mystic-700 rounded-lg disabled:opacity-50 
                       hover:bg-mystic-600 transition-colors"
            >
              上一页
            </button>
            <span className="px-4 py-2">第 {page} 页</span>
            <button
              onClick={() => setPage(p => p + 1)}
              disabled={posts.length < 20}
              className="px-4 py-2 bg-mystic-700 rounded-lg disabled:opacity-50 
                       hover:bg-mystic-600 transition-colors"
            >
              下一页
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
}
