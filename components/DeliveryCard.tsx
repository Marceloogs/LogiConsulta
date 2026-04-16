import React from 'react';
import { MapPin, Info, User, Phone, DollarSign, Navigation, Trash2, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Delivery } from '../types/delivery';
import { StatusBadge } from './StatusBadge';

interface DeliveryCardProps {
  delivery: Delivery;
  isSelected: boolean;
  onToggleSelection: (id: number) => void;
  onOpenInMaps: (delivery: Delivery) => void;
  onEdit: (delivery: Delivery) => void;
  onDelete: (id: number) => void;
  onSelectImage: (url: string) => void;
}

export const DeliveryCard: React.FC<DeliveryCardProps> = ({
  delivery,
  isSelected,
  onToggleSelection,
  onOpenInMaps,
  onEdit,
  onDelete,
  onSelectImage
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white p-6 rounded-2xl border transition-all cursor-pointer ${
        isSelected 
        ? 'border-indigo-500 ring-2 ring-indigo-100 shadow-md' 
        : 'border-zinc-200 shadow-sm hover:shadow-md'
      }`}
      onClick={() => onToggleSelection(delivery.id)}
    >
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div className="space-y-3 flex-1">
          <div className="flex items-center gap-3">
            <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
              isSelected
              ? 'bg-indigo-600 border-indigo-600'
              : 'bg-white border-zinc-300'
            }`}>
              {isSelected && <CheckCircle2 className="w-4 h-4 text-white" />}
            </div>
            <span className="bg-indigo-50 text-indigo-700 text-xs font-bold px-2 py-1 rounded uppercase">
              {delivery.estado}
            </span>
            <h2 className="text-lg font-bold text-zinc-800">{delivery.cliente}</h2>
            <span className="text-zinc-400 text-sm font-mono">#{delivery.codigo_cliente}</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-sm">
            <div className="flex items-center gap-2 text-zinc-600">
              <MapPin className="w-4 h-4 text-zinc-400" />
              <span>{delivery.cidade} - {delivery.endereco}</span>
            </div>
            <div className="flex items-start gap-2 text-zinc-600">
              <Info className="w-4 h-4 text-zinc-400 mt-0.5" />
              <span>{delivery.informacoes || 'Sem informações adicionais'}</span>
            </div>
          </div>

          {(delivery.nome_chapa || delivery.valor_fardo) && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-3 bg-zinc-50 rounded-xl border border-zinc-100 mt-2 text-sm">
              {delivery.nome_chapa && (
                <div className="flex items-center gap-2 text-zinc-700">
                  <User className="w-4 h-4 text-indigo-500" />
                  <span className="font-medium">Chapa:</span> {delivery.nome_chapa}
                </div>
              )}
              {delivery.telefone_chapa && (
                <div className="flex items-center gap-2 text-zinc-700">
                  <Phone className="w-4 h-4 text-indigo-500" />
                  <span className="font-medium">Tel:</span> {delivery.telefone_chapa}
                </div>
              )}
              {delivery.valor_fardo && (
                <div className="flex items-center gap-2 text-zinc-700">
                  <DollarSign className="w-4 h-4 text-emerald-500" />
                  <span className="font-medium">Valor/Fardo:</span> R$ {delivery.valor_fardo}
                </div>
              )}
            </div>
          )}

          {delivery.fotos && delivery.fotos.length > 0 && (
            <div className="flex gap-2 pt-2 overflow-x-auto pb-2 scrollbar-hide">
              {delivery.fotos.map((foto, idx) => (
                <img
                  key={idx}
                  src={foto}
                  alt={`Foto ${idx + 1}`}
                  className="w-20 h-20 object-cover rounded-lg border border-zinc-200 cursor-pointer hover:opacity-80 transition-opacity flex-shrink-0"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectImage(foto);
                  }}
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col items-end justify-between gap-2">
          <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => onOpenInMaps(delivery)}
              className="p-2 text-zinc-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
              title="Abrir no Google Maps"
            >
              <Navigation className="w-[18px] h-[18px]" />
            </button>
            <button
              onClick={() => onEdit(delivery)}
              className="p-2 text-zinc-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
              title="Editar cadastro"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>
            </button>
            <button
              onClick={() => onDelete(delivery.id)}
              className="p-2 text-zinc-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
              title="Excluir cadastro"
            >
              <Trash2 className="w-[18px] h-[18px]" />
            </button>
            <StatusBadge status={delivery.status} />
          </div>
          <span className="text-xs text-zinc-400">
            Cadastrado em {new Date(delivery.created_at).toLocaleDateString('pt-BR')}
          </span>
        </div>
      </div>
    </motion.div>
  );
};
