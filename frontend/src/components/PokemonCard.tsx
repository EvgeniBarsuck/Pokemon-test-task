import clsx from 'clsx';
import type { PokemonSummary } from '../types';

interface Props {
  pokemon: PokemonSummary;
  selected?: boolean;
  onToggle?: (p: PokemonSummary) => void;
  selectable?: boolean;
}

export function PokemonCard({ pokemon, selected, onToggle, selectable = true }: Props) {
  return (
    <button
      type="button"
      onClick={() => onToggle?.(pokemon)}
      disabled={!selectable}
      className={clsx(
        'card flex flex-col items-center gap-2 p-3 text-center transition',
        selectable && 'hover:-translate-y-0.5 hover:shadow-md',
        selected && 'border-brand-500 ring-2 ring-brand-500/40',
      )}
    >
      <div className="flex h-24 w-24 items-center justify-center">
        {pokemon.sprite ? (
          <img src={pokemon.sprite} alt={pokemon.name} className="h-24 w-24 object-contain" loading="lazy" />
        ) : (
          <span className="text-xs text-slate-400">no image</span>
        )}
      </div>
      <div className="text-xs text-slate-400">#{pokemon.id}</div>
      <div className="font-semibold capitalize">{pokemon.name}</div>
      <div className="flex flex-wrap justify-center gap-1">
        {pokemon.types.map((t) => (
          <span key={t} className="badge capitalize">
            {t}
          </span>
        ))}
      </div>
      <div className="text-xs text-slate-500">{pokemon.weight} hg</div>
    </button>
  );
}
