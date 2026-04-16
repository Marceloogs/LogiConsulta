import React from 'react';
import { Search, MapPin, Plus } from 'lucide-react';

interface HeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: (e: React.FormEvent) => void;
  onNew: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  search,
  onSearchChange,
  onSearchSubmit,
  onNew
}) => {
  return (
    <header className="bg-white border-b border-zinc-200 sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <MapPin className="text-white w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">LogiConsult</h1>
        </div>

        <form onSubmit={onSearchSubmit} className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Buscar por código, cidade, endereço ou cliente..."
            className="w-full pl-10 pr-4 py-2 bg-zinc-100 border-transparent focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 rounded-xl transition-all outline-none text-sm"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </form>

        <button
          onClick={onNew}
          className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl font-medium transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5" />
          <span>Novo Cadastro</span>
        </button>
      </div>
    </header>
  );
};
