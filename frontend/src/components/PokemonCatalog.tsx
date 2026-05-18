import { useState } from 'react';
import { X } from 'lucide-react';
import { POKEMON_PAGE_SIZE } from '../config';
import { usePokemonQuery } from '../hooks/usePokemon';
import type { PokemonSummary } from '../types';
import { PokemonCard } from './PokemonCard';

interface Props {
  selected: PokemonSummary[];
  onToggle: (p: PokemonSummary) => void;
}

export function PokemonCatalog({ selected, onToggle }: Props) {
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');

  const { data, isLoading, error } = usePokemonQuery({ page, search });

  const onSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(0);
    setSearch(searchInput.trim().toLowerCase());
  };

  const clearSearch = () => {
    setSearch('');
    setSearchInput('');
    setPage(0);
  };

  return (
    <div>
      <form onSubmit={onSearchSubmit} className="mb-4 flex gap-2">
        <input
          className="input"
          placeholder="Search by exact name (e.g. pikachu)"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <button className="btn-secondary" type="submit">
          Search
        </button>
        {search && (
          <button type="button" className="btn-secondary" onClick={clearSearch}>
            <X className="h-4 w-4" />
          </button>
        )}
      </form>

      {isLoading && <div className="text-slate-500">Loading Pokémon…</div>}
      {error && <div className="text-red-600">Error: {error.message}</div>}

      {data && (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {data.items.map((p) => (
              <PokemonCard
                key={p.id}
                pokemon={p}
                selected={selected.some((x) => x.id === p.id)}
                onToggle={onToggle}
              />
            ))}
          </div>

          {!search && (
            <div className="mt-4 flex items-center justify-between">
              <button
                type="button"
                className="btn-secondary"
                disabled={page === 0}
                onClick={() => setPage((p) => Math.max(0, p - 1))}
              >
                Back
              </button>
              <span className="text-sm text-slate-500">
                Page {page + 1} of {Math.max(1, Math.ceil(data.total / POKEMON_PAGE_SIZE))}
              </span>
              <button
                type="button"
                className="btn-secondary"
                disabled={(page + 1) * POKEMON_PAGE_SIZE >= data.total}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
