import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BarChart3, BookOpenText, CalendarDays, ClipboardCheck, Gamepad2, GraduationCap, Info, LayoutDashboard, Library, Mic, Menu, Printer, Settings as Cog, Type, Volume2, X, type LucideIcon } from 'lucide-react';
import { useStore } from '@/lib/store';
import { cn } from '@/lib/utils';

const NAV: { to: string; en: string; bn: string; icon: LucideIcon }[] = [
  { to: '/phonics', icon: BookOpenText, en: 'Phonics', bn: 'ফনিক্স' }, { to: '/dashboard', icon: LayoutDashboard, en: 'My Learning', bn: 'আমার শেখা' }, { to: '/curriculum', icon: CalendarDays, en: '100 Days', bn: '১০০ দিন' },
  { to: '/games', icon: Gamepad2, en: 'Games', bn: 'গেম' }, { to: '/stories', icon: Library, en: 'Stories', bn: 'গল্প' }, { to: '/sounds', icon: Volume2, en: 'Sounds', bn: 'ধ্বনি' },
  { to: '/alphabet', icon: Type, en: 'Alphabet', bn: 'বর্ণমালা' }, { to: '/words', icon: BookOpenText, en: 'Words', bn: 'শব্দ' }, { to: '/pronounce', icon: Mic, en: 'Speak', bn: 'বলো' },
  { to: '/assess', icon: ClipboardCheck, en: 'Assess', bn: 'মূল্যায়ন' }, { to: '/teacher', icon: GraduationCap, en: 'Teacher Mode', bn: 'শিক্ষক মোড' }, { to: '/worksheets', icon: Printer, en: 'Worksheets', bn: 'ওয়ার্কশিট' },
  { to: '/report', icon: BarChart3, en: 'Report', bn: 'রিপোর্ট' }, { to: '/settings', icon: Cog, en: 'Settings', bn: 'সেটিংস' }, { to: '/about', icon: Info, en: 'About', bn: 'পরিচিতি' },
];

export function Shell({ children }: { children: ReactNode }) {
  const { t, prefs, setPrefs } = useStore();
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [loc.pathname]);
  return (
    <div className="min-h-screen">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-xl focus:bg-white focus:p-3">{t('Skip to content', 'মূল অংশে যাও')}</a>
      <header className="no-print sticky top-0 z-30 border-b-2 border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2">
          <Link to="/" className="flex items-center gap-2" aria-label="SkillDev Academy">
            <img src="/skilldev-logo-horizontal.png" alt="" className="h-9 w-auto" width="130" height="36" decoding="async" />
          </Link>
          <Link to="/phonics" className="chip hidden sm:inline-flex">SkillDev Phonics</Link>
          <div className="ml-auto flex items-center gap-2">
            <button type="button" className="btn btn-soft min-h-11 px-3 text-sm" onClick={() => setPrefs({ lang: prefs.lang === 'bn' ? 'en' : 'bn' })} aria-label={t('Switch to Bangla', 'English-এ বদলাও')}>{prefs.lang === 'bn' ? 'English' : 'বাংলা'}</button>
            <button type="button" className="btn btn-soft min-h-11 px-3" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label={t('Menu', 'মেনু')}>{open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}</button>
          </div>
        </div>
        <nav id="menu" aria-label="Main" className={cn('border-t-2 border-line bg-white', open ? 'block' : 'hidden lg:block')}>
          <ul className="mx-auto flex max-w-6xl flex-wrap gap-1 px-4 py-2">
            {NAV.map((n) => (
              <li key={n.to}><NavLink to={n.to} className={({ isActive }) => cn('inline-flex min-h-10 items-center gap-1.5 rounded-xl px-3 text-sm font-bold', isActive ? 'bg-indigo text-white' : 'hover:bg-indigo-soft')}><n.icon className="h-4 w-4 shrink-0" aria-hidden />{t(n.en, n.bn)}</NavLink></li>
            ))}
          </ul>
        </nav>
      </header>
      <main id="main" className="mx-auto max-w-6xl px-4 py-6">{children}</main>
      <footer className="no-print border-t-2 border-line bg-white py-6 text-center text-sm font-semibold text-mute">
        <p>SkillDev Phonics — {t('A SkillDev Academy product', 'একটি SkillDev Academy পণ্য')}</p>
        <p>{t('No accounts. No tracking. Progress stays in this browser.', 'কোনো অ্যাকাউন্ট নেই। কোনো ট্র্যাকিং নেই। অগ্রগতি এই browser-এই থাকে।')}</p>
        <p>&copy; {new Date().getFullYear()} SkillDev Academy. {t('All rights reserved.', 'সর্বস্বত্ব সংরক্ষিত।')}</p>
      </footer>
    </div>
  );
}
