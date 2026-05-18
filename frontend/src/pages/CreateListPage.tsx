import { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Upload, X } from 'lucide-react';
import { LIST_RULES } from '../config';
import { useCreateList, useUploadList } from '../hooks/useLists';
import type { PokemonList, PokemonSummary } from '../types';
import { PokemonCatalog } from '../components/PokemonCatalog';
import { RulesSummary } from '../components/RulesSummary';

export function CreateListPage() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [selected, setSelected] = useState<PokemonSummary[]>([]);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const totals = useMemo(() => {
    const totalWeight = selected.reduce((sum, p) => sum + p.weight, 0);
    const speciesCount = new Set(selected.map((p) => p.id)).size;
    return { totalWeight, speciesCount };
  }, [selected]);

  const onCreated = (list: PokemonList) => navigate(`/lists/${list.id}`);

  const createMutation = useCreateList();
  const uploadMutation = useUploadList();

  const toggle = (p: PokemonSummary) => {
    setError(null);
    setSelected((prev) =>
      prev.some((x) => x.id === p.id) ? prev.filter((x) => x.id !== p.id) : [...prev, p],
    );
  };

  const canSave =
    name.trim().length > 0 &&
    totals.speciesCount >= LIST_RULES.MIN_SPECIES &&
    totals.totalWeight <= LIST_RULES.MAX_TOTAL_WEIGHT_HG;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <button className="btn-secondary" onClick={() => navigate(-1)} type="button">
          <ArrowLeft className="h-4 w-4" /> Back
        </button>
        <h1 className="flex-1 text-2xl font-bold">Create list</h1>
        <button
          className="btn-secondary"
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploadMutation.isPending}
        >
          <Upload className="h-4 w-4" /> Import from file
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              uploadMutation.mutate(file, {
                onSuccess: onCreated,
                onError: (err) => setError(err.message),
              });
            }
            e.target.value = '';
          }}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <PokemonCatalog selected={selected} onToggle={toggle} />

        <aside className="space-y-4">
          <div className="card p-4">
            <label className="mb-1 block text-sm font-medium">List name</label>
            <input
              className="input"
              placeholder="e.g. My starter team"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={100}
            />
          </div>

          <RulesSummary speciesCount={totals.speciesCount} totalWeight={totals.totalWeight} />

          <div className="card p-4">
            <div className="mb-2 text-sm font-medium">Selected: {selected.length}</div>
            {selected.length === 0 ? (
              <div className="text-xs text-slate-500">
                Click Pokémon on the left to add them to the list
              </div>
            ) : (
              <ul className="max-h-64 space-y-1 overflow-auto text-sm">
                {selected.map((p) => (
                  <li
                    key={p.id}
                    className="flex items-center justify-between rounded bg-slate-50 px-2 py-1"
                  >
                    <span className="capitalize">
                      #{p.id} {p.name}{' '}
                      <span className="text-xs text-slate-400">· {p.weight} hg</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => toggle(p)}
                      className="text-red-600 hover:text-red-800"
                      aria-label={`Remove ${p.name}`}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {error && (
            <div className="card border-red-300 bg-red-50 p-3 text-sm text-red-700">{error}</div>
          )}

          <button
            type="button"
            className="btn-primary w-full"
            disabled={!canSave || createMutation.isPending}
            onClick={() => {
              setError(null);
              createMutation.mutate(
                { name: name.trim(), pokemonNames: selected.map((p) => p.name) },
                {
                  onSuccess: onCreated,
                  onError: (err) => setError(err.message),
                },
              );
            }}
          >
            <Save className="h-4 w-4" />
            {createMutation.isPending ? 'Saving…' : 'Save list'}
          </button>
        </aside>
      </div>
    </div>
  );
}
