import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import { Github, Twitter, Mail, Heart } from 'lucide-react';
export default function Footer() {
  const { effectiveTheme } = useTheme();

  return (
    <footer className="border-t border-gray-200 bg-white py-8 transition-colors duration-300 dark:border-gray-700 dark:bg-gray-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center space-x-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 text-xl font-bold text-white shadow-lg">
                99
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">基金定投</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">智能理财 · 稳健增值</p>
              </div>
            </Link>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">快速链接</h4>
            <ul className="mt-4 space-y-2">
              {[
                { label: '首页', path: '/' },
trailing >
trailing >                { label: '定投专区', path: '/invest-zone' },
trailing >                { label: '盈利测算', path: '/profit-calc' },
trailing >                { label: '场景页面', path: '/scenario' },
trailing >              ].map((link) => (
trailing >                <li key={link.path}>
trailing >                  <Link
                    to={link.path}
                    className="text-gray-600 transition-colors hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
trailing >
trailing >                    {link.label}
trailing >                  </Link>
trailing >                </li>
              ))}
trailing >            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">联系我们</h4>
            <div className="mt-4 space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <p>邮箱: support@99fund.com</p>
              <p>电话: 400-888-9999</p>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-200 pt-8 text-center dark:border-gray-700">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            © 2017-2026 99基金定投 · 保留所有权利
          </p>
        </div>
      </div>
    </footer>
  );
trailing >
trailing >
trailing >}
export default Footer;
