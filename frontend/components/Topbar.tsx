'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Bell,
  HelpCircle,
  LogOut,
  Menu,
  MessageSquare,
  Moon,
  Settings,
  Sun,
  UserCircle,
  X,
} from 'lucide-react';

export default function Topbar({
  academyName = 'Vijayawada blues',
}: {
  academyName?: string;
}) {
  const router = useRouter();
  const [darkMode, setDarkMode] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem('playgrid-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldUseDark = storedTheme ? storedTheme === 'dark' : prefersDark;

    setDarkMode(shouldUseDark);
    document.documentElement.classList.toggle('app-dark', shouldUseDark);
  }, []);

  const toggleTheme = useCallback(() => {
    const nextDarkMode = !darkMode;

    setDarkMode(nextDarkMode);
    localStorage.setItem('playgrid-theme', nextDarkMode ? 'dark' : 'light');
    document.documentElement.classList.toggle('app-dark', nextDarkMode);
  }, [darkMode]);

  const logout = useCallback(() => {
    localStorage.removeItem('playgrid_token');
    localStorage.removeItem('playgrid_user');
    localStorage.removeItem('playgrid_role');
    localStorage.removeItem('playgrid_permissions');
    localStorage.removeItem('isAuthenticated');
    document.cookie = 'pg_role=; Max-Age=0; path=/';
    document.cookie = 'pg_token=; Max-Age=0; path=/';
    document.cookie = 'pg_permissions=; Max-Age=0; path=/';
    router.push('/');
  }, [router]);

  return (
    <>
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 shadow-sm lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="lg:hidden text-slate-600 hover:text-slate-900"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu size={24} />
          </button>
          <h2 className="text-lg font-bold text-slate-800 md:text-xl">
            Welcome, {academyName}
          </h2>
        </div>

      <div className="flex items-center gap-2 text-slate-600 md:gap-4">
        <button
          type="button"
          onClick={() => router.push('/announcements')}
          title="Notifications"
          aria-label="Open notifications"
          className="relative rounded-xl p-2 transition hover:bg-slate-100 hover:text-blue-600"
        >
          <Bell size={20} />
          <span className="absolute right-0 top-0 rounded-full bg-red-500 px-1.5 text-[10px] font-bold leading-4 text-white">
            6
          </span>
        </button>

        <button
          type="button"
          onClick={() => router.push('/chat')}
          title="Chat"
          aria-label="Open chat"
          className="rounded-xl p-2 transition hover:bg-slate-100 hover:text-blue-600"
        >
          <MessageSquare size={20} />
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          className="rounded-xl p-2 transition hover:bg-slate-100 hover:text-blue-600"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <div className="relative">
          <button
            type="button"
            onClick={() => setProfileOpen((prev) => !prev)}
            title="Profile"
            aria-label="Open profile menu"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-black text-blue-700 ring-2 ring-transparent transition hover:ring-blue-200"
          >
            DC
          </button>

          {profileOpen ? (
            <div className="absolute right-0 mt-3 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white py-2 text-sm shadow-xl">
              <div className="border-b border-slate-100 px-4 py-3">
                <p className="font-black text-slate-900">Durgesh Chowdary</p>
                <p className="text-xs font-semibold text-slate-500">
                  Vijayawada Blues
                </p>
              </div>

              <Link
                href="/settings"
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-3 px-4 py-3 font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600"
              >
                <Settings size={17} />
                Settings
              </Link>

              <Link
                href="/help-center"
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-3 px-4 py-3 font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600"
              >
                <HelpCircle size={17} />
                Help Center
              </Link>

              <Link
                href="/tickets"
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-3 px-4 py-3 font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600"
              >
                <UserCircle size={17} />
                Support Tickets
              </Link>

              <button
                type="button"
                onClick={logout}
                className="flex w-full items-center gap-3 px-4 py-3 text-left font-bold text-red-600 hover:bg-red-50"
              >
                <LogOut size={18} />
                Log out
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative flex w-[280px] flex-col bg-white border-r border-slate-200">
            <button
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-900"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
            >
              <X size={24} />
            </button>
            <div className="flex items-center gap-3 px-6 py-6 border-b border-slate-100">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white font-black shadow-lg shadow-blue-200">
                PG
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-black tracking-tight text-slate-900">PlayGrid AI</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-blue-600">Enterprise</span>
              </div>
            </div>

            <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
              <div>
                <p className="mb-3 px-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                  Active Pitch
                </p>
                <div className="space-y-1">
                  {[
                    { href: '/dashboard', label: 'Dashboard' },
                    { href: '/students', label: 'Students' },
                    { href: '/coaches', label: 'HRMS' },
                    { href: '/events', label: 'Events' },
                    { href: '/batches', label: 'Training Sessions' },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-3 px-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                  Back-Office
                </p>
                <div className="space-y-1">
                  {[
                    { href: '/payments', label: 'Finance' },
                    { href: '/kpi', label: 'KPI Dashboard' },
                    { href: '/crm', label: 'Student CRM' },
                    { href: '/chat', label: 'Chat' },
                    { href: '/delivery-logs', label: 'Delivery Logs' },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-3 px-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                  Support
                </p>
                <div className="space-y-1">
                  {[
                    { href: '/tickets', label: 'Tickets' },
                    { href: '/announcements', label: 'Announcements' },
                    { href: '/settings', label: 'Settings' },
                    { href: '/help-center', label: 'Help Center' },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </nav>

            <div className="border-t border-slate-100 p-4">
              <button
                type="button"
                onClick={logout}
                className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left font-bold text-red-600 hover:bg-red-50"
              >
                <LogOut size={18} />
                Log out
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
