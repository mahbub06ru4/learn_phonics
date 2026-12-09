import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Shell } from './Shell';

const P = (f: () => Promise<{ default: React.ComponentType }>) => lazy(f);
const Home = P(() => import('@/pages/Home'));
const Landing = P(() => import('@/pages/Landing'));
const Levels = P(() => import('@/pages/Levels'));
const Curriculum = P(() => import('@/pages/Curriculum'));
const Dashboard = P(() => import('@/pages/Dashboard'));
const LessonPage = P(() => import('@/pages/LessonPage'));
const Sounds = P(() => import('@/pages/Sounds'));
const Alphabet = P(() => import('@/pages/Alphabet'));
const WordsPage = P(() => import('@/pages/WordsPage'));
const Games = P(() => import('@/pages/Games'));
const Stories = P(() => import('@/pages/Stories'));
const Pronounce = P(() => import('@/pages/Pronounce'));
const Assess = P(() => import('@/pages/Assess'));
const Report = P(() => import('@/pages/Report'));
const Teacher = P(() => import('@/pages/Teacher'));
const Worksheets = P(() => import('@/pages/Worksheets'));
const Settings = P(() => import('@/pages/Settings'));
const AudioChecklist = P(() => import('@/pages/AudioChecklist'));
const About = P(() => import('@/pages/About'));
const NotFound = P(() => import('@/pages/NotFound'));

export function App() {
  return (
    <Shell>
      <Suspense fallback={<p className="p-8 text-center text-lg font-bold" role="status">Loading…</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/phonics" element={<Landing />} />
          <Route path="/start" element={<Levels />} />
          <Route path="/curriculum" element={<Curriculum />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/lesson/:day" element={<LessonPage />} />
          <Route path="/sounds" element={<Sounds />} />
          <Route path="/alphabet" element={<Alphabet />} />
          <Route path="/words" element={<WordsPage />} />
          <Route path="/games" element={<Games />} />
          <Route path="/games/:id" element={<Games />} />
          <Route path="/stories" element={<Stories />} />
          <Route path="/stories/:id" element={<Stories />} />
          <Route path="/pronounce" element={<Pronounce />} />
          <Route path="/assess" element={<Assess />} />
          <Route path="/assess/:kind" element={<Assess />} />
          <Route path="/assess/:kind/:phase" element={<Assess />} />
          <Route path="/report" element={<Report />} />
          <Route path="/teacher" element={<Teacher />} />
          <Route path="/teacher/:day" element={<Teacher />} />
          <Route path="/worksheets" element={<Worksheets />} />
          <Route path="/worksheets/:day" element={<Worksheets />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/audio" element={<AudioChecklist />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Shell>
  );
}
