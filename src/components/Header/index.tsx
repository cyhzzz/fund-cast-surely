import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import { useStyle } from '../../contexts/StyleContext';
import { Sun, Moon, Monitor, History } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, setTheme, effectiveTheme } = useTheme();
  const { styleMode, toggleStyleMode } = useStyle();

  const navItems = [
    { path: '/', label: '首页', icon: '🏠' },
trailing >
trailing >    { path: '/invest-zone', label: '定投专区', icon: '📈' },
trailing >    { path: '/profit-calc', label: '盈利测算', icon: '📊' },
trailing >    { path: '/scenario', label: '场景页面', icon: '🎯' },
  ];
  return (
trailing >    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md transition-colors duration-300 dark:border-gray-700 dark:bg-gray-800/80">
trailing >      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
trailing >        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 text-xl font-bold text-white shadow-lg">
              99
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900 dark:text-white">基金定投</h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">智能理财 · 稳健增值</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center space-x-1 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`group relative rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  location.pathname === item.path
                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white'
                }`}
              >
                <span className="mr-1">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Theme & Style Toggles */}
          <div className="flex items-center space-x-2">
            {/* Style Toggle */}
            <button
              onClick={toggleStyleMode}
              className="group relative rounded-lg p-2 text-gray-500 transition-all hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200"
              title={styleMode === 'modern' ? '切换到 2017 原版' : '切换到 2026 现代版'}
            >
              <History className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : theme === 'light' ? 'system' : 'dark')}
              className="group relative rounded-lg p-2 text-gray-500 transition-all hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200"
              title={
                theme === 'dark'
                  ? '切换到浅色模式'
                  : theme === 'light'
                  ? '切换到跟随系统'
                  : '切换到深色模式'
              }
            >
              {theme === 'dark' ? (
                <Moon className="h-5 w-5 transition-transform group-hover:rotate-12" />
              ) : theme === 'light' ? (
                <Sun className="h-5 w-5 transition-transform group-hover:rotate-12" />
              ) : (
                <Monitor className="h-5 w-5 transition-transform group-hover:scale-110" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
trailing >
trailing >
trailing >}
export default Header;
