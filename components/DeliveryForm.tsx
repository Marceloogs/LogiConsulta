import React, { useRef } from 'react';
import { XCircle, Camera, Trash2, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Delivery, DeliveryFormData } from '../types/delivery';

interface DeliveryFormProps {
  show: boolean;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  formData: DeliveryFormData;
  setFormData: React.Dispatch<React.SetStateAction<DeliveryFormData>>;
  editingId: number | null;
  submitting: boolean;
}

export const DeliveryForm: React.FC<DeliveryFormProps> = ({
  show,
  onClose,
  onSubmit,
  formData,
  setFormData,
  editingId,
  submitting
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file: File) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          fotos: [...prev.fotos, reader.result as string]
        }));
      };
      reader.readAsDataURL(file);
    });
  };

  const removePhoto = (index: number) => {
    setFormData(prev => ({
      ...prev,
      fotos: prev.fotos.filter((_, i) => i !== index)
    }));
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-black/40 backdrop-blur-sm overflow-y-auto pt-10 pb-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden my-auto"
      >
        <div className="px-8 py-6 border-b border-zinc-100 flex justify-between items-center">
          <h2 className="text-xl font-bold">
            {editingId ? 'Editar Cadastro de Entrega' : 'Novo Cadastro de Entrega'}
          </h2>
          <button 
            onClick={onClose}
            className="text-zinc-400 hover:text-zinc-600 transition-colors"
          >
            <XCircle className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Estado</label>
              <input
                required
                type="text"
                placeholder="Ex: SP"
                className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all"
                value={formData.estado}
                onChange={(e) => setFormData({...formData, estado: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Cidade</label>
              <input
                required
                type="text"
                placeholder="Ex: São Paulo"
                className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all"
                value={formData.cidade}
                onChange={(e) => setFormData({...formData, cidade: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Cliente</label>
              <input
                required
                type="text"
                placeholder="Nome da empresa/cliente"
                className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all"
                value={formData.cliente}
                onChange={(e) => setFormData({...formData, cliente: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Código Cliente</label>
              <input
                required
                type="text"
                placeholder="Código interno"
                className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all"
                value={formData.codigo_cliente}
                onChange={(e) => setFormData({...formData, codigo_cliente: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Endereço</label>
            <input
              required
              type="text"
              placeholder="Rua, número, bairro..."
              className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all"
              value={formData.endereco}
              onChange={(e) => setFormData({...formData, endereco: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Nome do Chapa</label>
              <input
                type="text"
                placeholder="Nome do ajudante"
                className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all"
                value={formData.nome_chapa}
                onChange={(e) => setFormData({...formData, nome_chapa: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Telefone do Chapa</label>
              <input
                type="text"
                placeholder="(00) 00000-0000"
                className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all"
                value={formData.telefone_chapa}
                onChange={(e) => setFormData({...formData, telefone_chapa: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Valor por Fardo</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-sm">R$</span>
                <input
                  type="text"
                  placeholder="0,00"
                  className="w-full pl-9 pr-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all"
                  value={formData.valor_fardo}
                  onChange={(e) => setFormData({...formData, valor_fardo: e.target.value})}
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Informações Adicionais</label>
            <textarea
              rows={3}
              placeholder="Restrições de horário, docas, etc..."
              className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all resize-none"
              value={formData.informacoes}
              onChange={(e) => setFormData({...formData, informacoes: e.target.value})}
            />
          </div>

          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Fotos do Local</label>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
              {formData.fotos.map((foto, idx) => (
                <div key={idx} className="relative group aspect-square">
                  <img 
                    src={foto} 
                    className="w-full h-full object-cover rounded-xl border border-zinc-200" 
                    alt="Preview"
                    referrerPolicy="no-referrer"
                  />
                  <button
                    type="button"
                    onClick={() => removePhoto(idx)}
                    className="absolute -top-2 -right-2 bg-rose-500 text-white p-1 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="aspect-square flex flex-col items-center justify-center gap-2 border-2 border-dashed border-zinc-200 rounded-xl hover:border-indigo-400 hover:bg-indigo-50 transition-all text-zinc-400 hover:text-indigo-600"
              >
                <Camera className="w-6 h-6" />
                <span className="text-[10px] font-bold uppercase">Adicionar</span>
              </button>
            </div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              multiple
              accept="image/*"
              className="hidden"
            />
          </div>

          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Status de Entrega</label>
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setFormData({...formData, status: 'bom'})}
                className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${
                  formData.status === 'bom' 
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-700' 
                  : 'border-zinc-100 bg-zinc-50 text-zinc-400 hover:border-zinc-200'
                }`}
              >
                <CheckCircle2 className="w-6 h-6" />
                <span className="text-xs font-bold">Bom de ir</span>
              </button>
              <button
                type="button"
                onClick={() => setFormData({...formData, status: 'ruim'})}
                className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${
                  formData.status === 'ruim' 
                  ? 'border-amber-500 bg-amber-50 text-amber-700' 
                  : 'border-zinc-100 bg-zinc-50 text-zinc-400 hover:border-zinc-200'
                }`}
              >
                <AlertCircle className="w-6 h-6" />
                <span className="text-xs font-bold">Ruim de ir</span>
              </button>
              <button
                type="button"
                onClick={() => setFormData({...formData, status: 'no-sider'})}
                className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${
                  formData.status === 'no-sider' 
                  ? 'border-rose-500 bg-rose-50 text-rose-700' 
                  : 'border-zinc-100 bg-zinc-50 text-zinc-400 hover:border-zinc-200'
                }`}
              >
                <XCircle className="w-6 h-6" />
                <span className="text-xs font-bold">Não entra sider</span>
              </button>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 px-4 rounded-xl border border-zinc-200 font-bold text-zinc-600 hover:bg-zinc-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 py-3 px-4 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Salvando...</span>
                </>
              ) : (
                editingId ? 'Salvar Alterações' : 'Salvar Cadastro'
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
