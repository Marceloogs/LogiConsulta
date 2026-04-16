export interface Delivery {
  id: number;
  estado: string;
  cidade: string;
  cliente: string;
  codigo_cliente: string;
  endereco: string;
  informacoes: string;
  status: 'bom' | 'ruim' | 'no-sider';
  fotos: string[];
  nome_chapa?: string;
  telefone_chapa?: string;
  valor_fardo?: string;
  created_at: string;
}

export type DeliveryStatus = 'bom' | 'ruim' | 'no-sider';

export interface DeliveryFormData {
  estado: string;
  cidade: string;
  cliente: string;
  codigo_cliente: string;
  endereco: string;
  informacoes: string;
  status: DeliveryStatus;
  fotos: string[];
  nome_chapa: string;
  telefone_chapa: string;
  valor_fardo: string;
}
