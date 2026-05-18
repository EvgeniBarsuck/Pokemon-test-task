import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ListPreviewCard } from '../components/ListPreviewCard';
import { useDeleteList, useListsQuery } from '../hooks/useLists';

export function HomePage() {
  const { data: lists, isLoading, error } = useListsQuery();
  const deleteMutation = useDeleteList();

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Delete list "${name}"?`)) {
      deleteMutation.mutate(id, {
        onError: (err) => alert(`Failed to delete list: ${err.message}`),
      });
    }
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">My Pokémon collections</h1>
          <p className="text-sm text-slate-500">
            Create, view, export, and import Pokémon lists
          </p>
        </div>
        <Link to="/create" className="btn-primary">
          <Plus className="h-4 w-4" />
          Create new list
        </Link>
      </div>

      {isLoading && <div className="text-slate-500">Loading…</div>}
      {error && <div className="text-red-600">Error: {error.message}</div>}

      {lists?.length === 0 && (
        <div className="card p-8 text-center text-slate-500">
          No lists yet. Click "Create new list" to get started.
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {lists?.map((list) => (
          <ListPreviewCard
            key={list.id}
            list={list}
            onDelete={() => handleDelete(list.id, list.name)}
          />
        ))}
      </div>
    </div>
  );
}
