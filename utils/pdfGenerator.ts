import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Delivery } from '../types/delivery';
import { getStatusLabel } from './statusHelpers';

export const generateDeliveryPDF = (selectedDeliveries: Delivery[]) => {
  const doc = new jsPDF();

  // Header
  doc.setFontSize(20);
  doc.setTextColor(79, 70, 229); // Indigo-600
  doc.text('LogiConsult - Roteiro de Entrega', 14, 22);
  
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text(`Data: ${new Date().toLocaleDateString('pt-BR')} ${new Date().toLocaleTimeString('pt-BR')}`, 14, 30);
  doc.text(`Total de Clientes: ${selectedDeliveries.length}`, 14, 35);

  // Table Data
  const tableData = selectedDeliveries.map((d, index) => [
    index + 1,
    `${d.cliente}\n(#${d.codigo_cliente})`,
    `${d.endereco}\n${d.cidade} - ${d.estado}`,
    getStatusLabel(d.status),
    `${d.nome_chapa || '-'}\n${d.telefone_chapa || '-'}\nR$ ${d.valor_fardo || '0,00'}`
  ]);

  autoTable(doc, {
    startY: 45,
    head: [['#', 'Cliente', 'Endereço', 'Status', 'Chapa / Valor']],
    body: tableData,
    headStyles: { fillColor: [79, 70, 229] },
    styles: { fontSize: 8, cellPadding: 3 },
    columnStyles: {
      0: { cellWidth: 10 },
      1: { cellWidth: 40 },
      2: { cellWidth: 60 },
      3: { cellWidth: 30 },
      4: { cellWidth: 45 }
    }
  });

  // Footer
  const pageCount = (doc as any).internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text(`Página ${i} de ${pageCount} - Gerado por LogiConsult`, 14, doc.internal.pageSize.height - 10);
  }

  doc.save(`roteiro-entrega-${new Date().toISOString().split('T')[0]}.pdf`);
};
