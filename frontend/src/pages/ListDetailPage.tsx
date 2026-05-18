import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Download } from 'lucide-react';
import { listsApi } from '../api';
import { useListQuery } from '../hooks/useLists';
import { PokemonCard } from '../components/PokemonCard';
import { RulesSummary } from '../components/RulesSummary';

export function ListDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: list, isLoading, error } = useListQuery(id);

  if (isLoading) return <div className="text-slate-500">Loading…</div>;
  if (error) return <div className="text-red-600">Error: {error.message}</div>;
  if (!list) return null;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <Link to="/" className="btn-secondary">
          <ArrowLeft className="h-4 w-4" /> Back to collections
        </Link>
        <h1 className="flex-1 text-2xl font-bold">{list.name}</h1>
        <a href={listsApi.downloadUrl(list.id)} className="btn-primary">
          <Download className="h-4 w-4" /> Download
        </a>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <RulesSummary speciesCount={list.speciesCount} totalWeight={list.totalWeight} />
        <div className="card p-4">
          <div className="text-sm text-slate-500">Pokémon in list</div>
          <div className="mt-1 text-3xl font-semibold">{list.pokemons.length}</div>
        </div>
        <div className="card p-4">
          <div className="text-sm text-slate-500">Created</div>
          <div className="mt-1 text-base">{new Date(list.createdAt).toLocaleString()}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {list.pokemons.map((p) => (
          <PokemonCard key={p.id} pokemon={p} selectable={false} />
        ))}
      </div>
    </div>
  );
}
