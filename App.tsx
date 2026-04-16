import React, { useState, useEffect } from 'react';
import { Loader2, LogOut } from 'lucide-react';
import { useDeliveries } from './hooks/useDeliveries';
import { Delivery, DeliveryFormData } from './types/delivery';
import { Header } from './components/Header';
import { RouteBar } from './components/RouteBar';
import { DeliveryCard } from './components/DeliveryCard';
import { DeliveryForm } from './components/DeliveryForm';
import { ImageViewer } from './components/ImageViewer';
import { DeleteConfirmation } from './components/DeleteConfirmation';
import { Auth } from './components/Auth';
import { supabase } from './lib/supabase';
import { generateDeliveryPDF } from './utils/pdfGenerator';
import { Session } from '@supabase/supabase-js';

const initialFormData: DeliveryFormData = {
  estado: '',
  cidade: '',
  cliente: '',
  codigo_cliente: '',
  endereco: '',
  informacoes: '',
  status: 'bom',
  fotos: [],
  nome_chapa: '',
  telefone_chapa: '',
  valor_fardo: ''
};

export default function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState<DeliveryFormData>(initialFormData);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);
  const [selectedForRoute, setSelectedForRoute] = useState<number[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setInitializing(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const { deliveries, loading, deleteDelivery, saveDelivery, refresh } = useDeliveries(search);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    refresh();
  };

  const handleNew = () => {
    setEditingId(null);
    setFormData(initialFormData);
    setShowForm(true);
  };

  const handleEdit = (delivery: Delivery) => {
    setEditingId(delivery.id);
    setFormData({
      estado: delivery.estado,
      cidade: delivery.cidade,
      cliente: delivery.cliente,
      codigo_cliente: delivery.codigo_cliente,
      endereco: delivery.endereco,
      informacoes: delivery.informacoes,
      status: delivery.status,
      fotos: delivery.fotos || [],
      nome_chapa: delivery.nome_chapa || '',
      telefone_chapa: delivery.telefone_chapa || '',
      valor_fardo: delivery.valor_fardo || ''
    });
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    
    setSubmitting(true);
    const success = await saveDelivery(editingId, formData);
    if (success) {
      setShowForm(false);
      setEditingId(null);
      setFormData(initialFormData);
    }
    setSubmitting(false);
  };

  const handleConfirmDelete = async () => {
    if (confirmDelete) {
      const success = await deleteDelivery(confirmDelete);
      if (success) setConfirmDelete(null);
    }
  };

  const toggleRouteSelection = (id: number) => {
    setSelectedForRoute(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const openInMaps = (delivery: Delivery) => {
    const query = encodeURIComponent(`${delivery.endereco}, ${delivery.cidade}, ${delivery.estado}`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
  };

  const handleGenerateRoute = () => {
    if (selectedForRoute.length === 0) return;
    const selectedDeliveries = deliveries.filter(d => selectedForRoute.includes(d.id));
    const waypoints = selectedDeliveries.map(d => encodeURIComponent(`${d.endereco}, ${d.cidade}, ${d.estado}`));
    const origin = 'My+Location';
    const destination = waypoints[waypoints.length - 1];
    const travelWaypoints = waypoints.slice(0, -1).join('|');
    let url = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}`;
    if (travelWaypoints) url += `&waypoints=${travelWaypoints}`;
    url += '&travelmode=driving';
    window.open(url, '_blank');
  };

  const handleGeneratePDF = () => {
    const selectedDeliveries = deliveries.filter(d => selectedForRoute.includes(d.id));
    generateDeliveryPDF(selectedDeliveries);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  if (initializing) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-indigo-600 animate-spin" />
      </div>
    );
  }

  if (!session) {
    return <Auth />;
  }

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 font-sans">
      <Header 
        search={search} 
        onSearchChange={setSearch} 
        onSearchSubmit={handleSearchSubmit} 
        onNew={handleNew} 
      />

      <RouteBar 
        selectedCount={selectedForRoute.length}
        onClear={() => setSelectedForRoute([])}
        onGeneratePDF={handleGeneratePDF}
        onGenerateRoute={handleGenerateRoute}
      />

      <main className="max-w-5xl mx-auto px-4 py-8 relative">
        <div className="flex justify-between items-center mb-6">
          <div className="text-zinc-500 text-sm">
            Logado como: <span className="font-bold text-zinc-800">{session.user.email}</span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-rose-600 hover:text-rose-700 font-bold text-sm bg-rose-50 px-4 py-2 rounded-xl transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sair
          </button>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
            <p className="text-zinc-500 animate-pulse">Carregando informações...</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {deliveries.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-zinc-300">
                <p className="text-zinc-500">Nenhuma entrega encontrada.</p>
              </div>
            ) : (
              deliveries.map((delivery) => (
                <DeliveryCard
                  key={delivery.id}
                  delivery={delivery}
                  isSelected={selectedForRoute.includes(delivery.id)}
                  onToggleSelection={toggleRouteSelection}
                  onOpenInMaps={openInMaps}
                  onEdit={handleEdit}
                  onDelete={setConfirmDelete}
                  onSelectImage={setSelectedImage}
                />
              ))
            )}
          </div>
        )}
      </main>

      <DeliveryForm 
        show={showForm}
        onClose={() => setShowForm(false)}
        onSubmit={handleSubmit}
        formData={formData}
        setFormData={setFormData}
        editingId={editingId}
        submitting={submitting}
      />

      <ImageViewer 
        url={selectedImage}
        onClose={() => setSelectedImage(null)}
      />

      <DeleteConfirmation 
        show={!!confirmDelete}
        onClose={() => setConfirmDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
