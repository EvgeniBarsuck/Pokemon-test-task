import type { PokemonList } from '../types';
import { API_URL, handle } from './client';

interface RawPokemonList extends Omit<PokemonList, 'id'> {
  _id: string;
}

function fromRaw(raw: RawPokemonList): PokemonList {
  const { _id, ...rest } = raw;
  return { ...rest, id: _id };
}

export const listsApi = {
  listAll(): Promise<PokemonList[]> {
    return fetch(`${API_URL}/lists`)
      .then((r) => handle<RawPokemonList[]>(r))
      .then((raws) => raws.map(fromRaw));
  },

  getOne(id: string): Promise<PokemonList> {
    return fetch(`${API_URL}/lists/${id}`)
      .then((r) => handle<RawPokemonList>(r))
      .then(fromRaw);
  },

  create(payload: { name: string; pokemonNames: string[] }): Promise<PokemonList> {
    return fetch(`${API_URL}/lists`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then((r) => handle<RawPokemonList>(r))
      .then(fromRaw);
  },

  delete(id: string): Promise<void> {
    return fetch(`${API_URL}/lists/${id}`, { method: 'DELETE' }).then(async (r) => {
      if (!r.ok) await handle(r);
    });
  },

  downloadUrl(id: string): string {
    return `${API_URL}/lists/${id}/download`;
  },

  upload(file: File): Promise<PokemonList> {
    const fd = new FormData();
    fd.append('file', file);
    return fetch(`${API_URL}/lists/upload`, { method: 'POST', body: fd })
      .then((r) => handle<RawPokemonList>(r))
      .then(fromRaw);
  },
};
