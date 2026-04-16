import React from 'react';
import { CheckCircle2, AlertCircle, XCircle } from 'lucide-react';
import { DeliveryStatus } from '../types/delivery';

export const getStatusIcon = (status: string) => {
  switch (status) {
    case 'bom': return React.createElement(CheckCircle2, { className: "w-5 h-5 text-emerald-500" });
    case 'ruim': return React.createElement(AlertCircle, { className: "w-5 h-5 text-amber-500" });
    case 'no-sider': return React.createElement(XCircle, { className: "w-5 h-5 text-rose-500" });
    default: return null;
  }
};

export const getStatusLabel = (status: string) => {
  switch (status) {
    case 'bom': return 'Bom de ir';
    case 'ruim': return 'Ruim de ir';
    case 'no-sider': return 'Não entra sider';
    default: return '';
  }
};

export const getStatusStyles = (status: string) => {
  switch (status) {
    case 'bom': return 'bg-emerald-50 text-emerald-700 border-emerald-500';
    case 'ruim': return 'bg-amber-50 text-amber-700 border-amber-500';
    case 'no-sider': return 'bg-rose-50 text-rose-700 border-rose-500';
    default: return 'bg-zinc-50 text-zinc-400 border-zinc-100';
  }
};
