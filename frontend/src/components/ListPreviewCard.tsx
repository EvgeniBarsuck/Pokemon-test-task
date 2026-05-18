import { Download, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { listsApi } from '../api';
import type { PokemonList } from '../types';

interface Props {
  list: PokemonList;
  onDelete: () => void;
}

export function ListPreviewCard({ list, onDelete }: Props) {
  return (
    <div className="card flex flex-col p-4">
      <Link to={`/lists/${list.id}`} className="flex-1">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-slate-900">{list.name}</h3>
          <span className="badge">{list.pokemons.length} total</span>
        </div>
        <div className="mt-1 text-xs text-slate-500">
          Species: {list.speciesCount} · Weight: {list.totalWeight} hg
        </div>
        <div className="mt-3 flex -space-x-2">
          {list.pokemons.slice(0, 5).map((p) =>
            p.sprite ? (
              <img
                key={p.id}
                src={p.sprite}
                alt={p.name}
                title={p.name}
                className="h-10 w-10 rounded-full border-2 border-white bg-slate-100 object-contain"
              />
            ) : (
              <span
                key={p.id}
                title={p.name}
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-slate-100 text-[10px] text-slate-400"
              >
                ?
              </span>
            ),
          )}
          {list.pokemons.length > 5 && (
            <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-slate-100 text-xs text-slate-600">
              +{list.pokemons.length - 5}
            </span>
          )}
        </div>
      </Link>
      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-sm">
        <a
          href={listsApi.downloadUrl(list.id)}
          className="inline-flex items-center gap-1 text-brand-700 hover:underline"
        >
          <Download className="h-4 w-4" />
          Download
        </a>
        <button
          type="button"
          onClick={onDelete}
          className="inline-flex items-center gap-1 text-red-600 hover:underline"
        >
          <Trash2 className="h-4 w-4" />
          Delete
        </button>
      </div>
    </div>
  );
}
