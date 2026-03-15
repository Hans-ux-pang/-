'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Menu, X, Search, User, LogOut, PlusCircle, 
  Home, Flame, Compass 
} from 'lucide-react';
import { useAuthStore, useUIStore } from '@/lib/store';

export default function Layout({ children }) {
  const [searchInput, setSearchInput] = useState('');
  const { user, isAuthenticated, logout } = useAuthStore();
  const { sidebarOpen, setSidebarOpen, setSearchQuery } = useUIStore();
  const pathname = usePathname();

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchQuery(searchInput);
  };

  const categories = [
    { id: 'mystery', name: '未解之谜', icon: '🔮' },
    { id: 'conspiracy', name: '阴谋论', icon: '🕵️' },
    { id: 'supernatural', name: '超自然', icon: '👻' },
    { id: 'ancient', name: '古代文明', icon: '🏛️' },
    { id: 'alien', name: '外星生命', icon: '👽' },
    { id: 'paranormal', name: '灵异事件', icon: '🌙' },
    { id: 'secret', name: '机密档案', icon: '📁' },
  ];

  return (
    <div className="min-h-screen bg-mystic-900">
      {/* 顶部导航 */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-mystic-600">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-mystic-700 rounded-lg transition-colors lg:hidden"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl">🔮</span>
              <span className="font-bold text-lg hidden sm:block">
                <span className="text-gradient">世界秘密论坛</span>
              </span>
            </Link>
          </div>

          <form onSubmit={handleSearch} className="flex-1 max-w-md mx-4">
            <div className="relative">
              <input
                type="text"
                placeholder="搜索秘密..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full bg-mystic-800 border border-mystic-600 rounded-full py-2 pl-10 pr-4 
                         focus:outline-none focus:border-accent-purple text-sm"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
            </div>
          </form>

          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <>
                <Link 
                  href="/create"
                  className="hidden sm:flex items-center gap-2 px-4 py-2 bg-accent-purple hover:bg-purple-600 
                           rounded-full text-sm font-medium transition-colors"
                >
                  <PlusCircle size={16} />
                  发布
                </Link>
                <div className="relative group">
                  <button className="flex items-center gap-2 p-2 hover:bg-mystic-700 rounded-lg transition-colors">
                    <div className="w-8 h-8 bg-gradient-to-br from-accent-purple to-accent-cyan rounded-full 
                                  flex items-center justify-center text-sm font-bold">
                      {user?.username?.[0]?.toUpperCase() || '?'}
                    </div>
                  </button>
                  <div className="absolute right-0 top-full mt-2 w-48 bg-mystic-800 border border-mystic-600 
                                rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 
                                group-hover:visible transition-all">
                    <Link href="/profile" className="flex items-center gap-2 px-4 py-3 hover:bg-mystic-700 
                                                  rounded-t-lg transition-colors">
                      <User size={16} />
                      <span>个人中心</span>
                    </Link>
                    <button 
                      onClick={logout}
                      className="w-full flex items-center gap-2 px-4 py-3 hover:bg-mystic-700 
                               rounded-b-lg transition-colors text-red-400"
                    >
                      <LogOut size={16} />
                      <span>退出登录</span>
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link 
                  href="/login"
                  className="px-4 py-2 hover:bg-mystic-700 rounded-lg text-sm transition-colors"
                >
                  登录
                </Link>
                <Link 
                  href="/register"
                  className="px-4 py-2 bg-accent-purple hover:bg-purple-600 rounded-lg text-sm 
                           font-medium transition-colors"
                >
                  注册
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* 侧边栏 */}
      <aside className={`fixed left-0 top-16 bottom-0 w-64 bg-mystic-800 border-r border-mystic-600 
                       transform transition-transform duration-300 z-40
                       ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <nav className="p-4 space-y-2">
          <Link href="/" className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
            ${pathname === '/' ? 'bg-accent-purple/20 text-accent-purple' : 'hover:bg-mystic-700'}`}>
            <Home size={20} />
            <span>首页</span>
          </Link>
          <Link href="/?sort=hot" className="flex items-center gap-3 px-4 py-3 hover:bg-mystic-700 rounded-lg 
                                          transition-colors">
            <Flame size={20} className="text-accent-gold" />
            <span>热门</span>
          </Link>
          <Link href="/?sort=explore" className="flex items-center gap-3 px-4 py-3 hover:bg-mystic-700 rounded-lg 
                                              transition-colors">
            <Compass size={20} className="text-accent-cyan" />
            <span>探索</span>
          </Link>

          <div className="pt-4 mt-4 border-t border-mystic-600">
            <h3 className="px-4 text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
              分类
            </h3>
            {categories.map(cat => (
              <Link 
                key={cat.id}
                href={`/?category=${cat.id}`}
                className="flex items-center gap-3 px-4 py-2 hover:bg-mystic-700 rounded-lg 
                         transition-colors text-sm"
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </Link>
            ))}
          </div>
        </nav>
      </aside>

      {/* 遮罩 */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* 主内容区 */}
      <main className="pt-16 lg:pl-64 min-h-screen">
        <div className="max-w-5xl mx-auto p-4">
          {children}
        </div>
      </main>
    </div>
  );
}
