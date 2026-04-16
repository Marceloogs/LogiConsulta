import { useState, useEffect } from 'react';
import { Delivery, DeliveryFormData } from '../types/delivery';
import { supabase } from '../lib/supabase';

export function useDeliveries(search: string) {
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDeliveries = async (query = '') => {
    setLoading(true);
    setError(null);
    try {
      let q = supabase
        .from('deliveries')
        .select('*')
        .order('created_at', { ascending: false });

      if (query) {
        q = q.or(`codigo_cliente.ilike.%${query}%,cidade.ilike.%${query}%,estado.ilike.%${query}%,endereco.ilike.%${query}%,cliente.ilike.%${query}%`);
      }

      const { data, error: err } = await q;

      if (err) throw err;
      setDeliveries(data || []);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Erro ao carregar entregas');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchDeliveries(search);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  const refresh = () => fetchDeliveries(search);

  const deleteDelivery = async (id: number) => {
    try {
      const { error } = await supabase
        .from('deliveries')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      refresh();
      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  const saveDelivery = async (id: number | null, data: DeliveryFormData) => {
    try {
      if (id) {
        const { error } = await supabase
          .from('deliveries')
          .update(data)
          .eq('id', id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('deliveries')
          .insert([data]);
        if (error) throw error;
      }
      refresh();
      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  return {
    deliveries,
    loading,
    error,
    refresh,
    deleteDelivery,
    saveDelivery
  };
}
