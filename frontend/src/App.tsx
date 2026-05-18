import { Link, Route, Routes } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { API_URL } from './config';
import { CreateListPage } from './pages/CreateListPage';
import { HomePage } from './pages/HomePage';
import { ListDetailPage } from './pages/ListDetailPage';

export function App() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link to="/" className="flex items-center gap-2 text-lg font-semibold text-slate-900">
            <Sparkles className="h-5 w-5 text-brand-600" />
            Pokédex Collections
          </Link>
          <nav className="text-sm text-slate-600">
            <a
              href={`${API_URL}/docs`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-brand-600"
            >
              API Docs
            </a>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/create" element={<CreateListPage />} />
          <Route path="/lists/:id" element={<ListDetailPage />} />
        </Routes>
      </main>
    </div>
  );
}
