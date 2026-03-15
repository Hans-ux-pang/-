'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { 
  ArrowLeft, MessageCircle, ThumbsUp, Eye, Share2, Flag
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { api } from '@/lib/api';
import Layout from '@/components/Layout';

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [commentContent, setCommentContent] = useState('');

  useEffect(() => {
    if (id) {
      loadPost();
      loadComments();
    }
  }, [id]);

  const loadPost = async () => {
    try {
      const data = await api.getPost(id);
      setPost(data.post);
    } catch (error) {
      console.error(error);
    }
    setIsLoading(false);
  };

  const loadComments = async () => {
    try {
      const data = await api.getComments(id);
      setComments(data.comments);
    } catch (error) {
      console.error(error);
    }
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 border-2 border-accent-purple border-t-transparent rounded-full animate-spin" />
        </div>
      </Layout>
    );
  }

  if (!post) {
    return (
      <Layout>
        <div className="text-center py-20">
          <p className="text-gray-500">帖子不存在或已被删除</p>
          <Link href="/" className="text-accent-purple hover:underline mt-4 inline-block">
            返回首页
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="fade-in">
        <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-white mb-4 transition-colors">
          <ArrowLeft size={18} />
          返回
        </Link>

        <article className="bg-mystic-800 border border-mystic-600 rounded-xl overflow-hidden mb-6">
          <div className="p-6 border-b border-mystic-600">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-accent-purple/20 text-accent-purple rounded-full text-sm">
                {post.category}
              </span>
              <span className="text-gray-500 text-sm">
                {formatDistanceToNow(post.created_at * 1000, { addSuffix: true, locale: zhCN })}
              </span>
            </div>
            <h1 className="text-2xl font-bold mb-4">{post.title}</h1>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-accent-purple to-accent-cyan rounded-full 
                            flex items-center justify-center text-lg font-bold">
                {post.username?.[0]?.toUpperCase() || '?'}
              </div>
              <div>
                <p className="font-medium">{post.username}</p>
                <p className="text-sm text-gray-500">{post.author_bio || '神秘探索者'}</p>
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="prose prose-invert max-w-none">
              {post.content.split('\n').map((paragraph, i) => (
                <p key={i} className="mb-4 text-gray-300 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {post.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-mystic-600">
                {post.tags.map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-mystic-700 rounded-full text-sm text-gray-400">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="px-6 py-4 bg-mystic-700/50 border-t border-mystic-600">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 px-4 py-2 hover:bg-mystic-600 rounded-lg transition-colors">
                  <ThumbsUp size={18} />
                  <span>{post.likes}</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-2 hover:bg-mystic-600 rounded-lg transition-colors">
                  <MessageCircle size={18} />
                  <span>{comments.length}</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-2 hover:bg-mystic-600 rounded-lg transition-colors">
                  <Eye size={18} />
                  <span>{post.views}</span>
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-mystic-600 rounded-lg transition-colors">
                  <Share2 size={18} />
                </button>
                <button className="p-2 hover:bg-mystic-600 rounded-lg transition-colors">
                  <Flag size={18} />
                </button>
              </div>
            </div>
          </div>
        </article>

        <div className="bg-mystic-800 border border-mystic-600 rounded-xl p-6">
          <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
            <MessageCircle size={20} className="text-accent-purple" />
            评论 ({comments.length})
          </h2>

          <div className="space-y-4">
            {comments.length === 0 ? (
              <div className="text-center py-10 text-gray-500">
                <MessageCircle className="mx-auto mb-3 opacity-50" size={32} />
                <p>暂无评论，来说点什么吧</p>
              </div>
            ) : (
              comments.map(comment => (
                <div key={comment.id} className="flex gap-4 p-4 bg-mystic-900/50 rounded-lg">
                  <div className="w-10 h-10 bg-gradient-to-br from-accent-cyan to-accent-purple rounded-full 
                                flex items-center justify-center text-sm font-bold flex-shrink-0">
                    {comment.username?.[0]?.toUpperCase() || '?'}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-medium">{comment.username}</span>
                      <span className="text-gray-500 text-sm">
                        {formatDistanceToNow(comment.created_at * 1000, { addSuffix: true, locale: zhCN })}
                      </span>
                    </div>
                    <p className="text-gray-300">{comment.content}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
