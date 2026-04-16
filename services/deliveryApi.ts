import { Delivery, DeliveryFormData } from '../types/delivery';

export const deliveryApi = {
  async fetchAll(search = ''): Promise<Delivery[]> {
    const response = await fetch(`/api/deliveries?search=${encodeURIComponent(search)}`);
    if (!response.ok) throw new Error('Erro ao buscar entregas');
    return response.json();
  },

  async create(data: DeliveryFormData): Promise<{ id: number }> {
    const response = await fetch('/api/deliveries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Erro ao criar entrega');
    return response.json();
  },

  async update(id: number, data: DeliveryFormData): Promise<{ success: boolean }> {
    const response = await fetch(`/api/deliveries/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Erro ao atualizar entrega');
    return response.json();
  },

  async delete(id: number): Promise<{ success: boolean }> {
    const response = await fetch(`/api/deliveries/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Erro ao excluir entrega');
    return response.json();
  }
};
