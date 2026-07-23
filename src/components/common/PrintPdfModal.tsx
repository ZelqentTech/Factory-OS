import React from "react";
import { Modal } from "./Modal";
import { Printer, Download, Building2 } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

interface PrintPdfModalProps {
  isOpen: boolean;
  onClose: () => void;
  documentTitle: string;
  documentType: "Invoice" | "WorkOrder" | "PurchaseOrder" | "DispatchNote";
  data: any;
}

export const PrintPdfModal: React.FC<PrintPdfModalProps> = ({
  isOpen,
  onClose,
  documentTitle,
  documentType,
  data,
}) => {
  const { factory } = useAuth();

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = () => {
    const element = document.getElementById("printable-pdf-area");
    if (!element) return;
    const printWindow = window.open("", "", "width=800,height=900");
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>${documentTitle}</title>
          <style>
            body { font-family: system-ui, sans-serif; padding: 30px; color: #1e293b; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border: 1px solid #cbd5e1; padding: 8px 12px; font-size: 12px; text-align: left; }
            th { background-color: #f1f5f9; font-weight: 600; }
            .header { display: flex; justify-content: space-between; border-bottom: 2px solid #0f172a; padding-bottom: 12px; }
            .title { font-size: 20px; font-weight: bold; }
            .badge { display: inline-block; padding: 4px 8px; border-radius: 4px; background: #e2e8f0; font-size: 11px; }
          </style>
        </head>
        <body>
          ${element.innerHTML}
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 250);
  };

  if (!data) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={documentTitle} maxWidth="2xl">
      <div className="flex flex-col gap-4">
        {/* Printable Canvas */}
        <div
          id="printable-pdf-area"
          className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white p-6 text-slate-900 shadow-xs font-sans text-xs"
        >
          {/* Header */}
          <div className="flex justify-between items-start border-b border-slate-300 pb-4">
            <div>
              <div className="flex items-center gap-2 font-bold text-lg text-slate-900">
                <Building2 className="h-5 w-5 text-blue-600" />
                {factory.name}
              </div>
              <p className="text-slate-500 mt-1">{factory.address}</p>
              <p className="text-slate-500">GST Registration: {factory.taxRegistrationNumber}</p>
              <p className="text-slate-500">Tel: {factory.phone} | Email: {factory.email}</p>
            </div>
            <div className="text-right">
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 font-semibold rounded text-xs uppercase tracking-wider">
                {documentType}
              </span>
              <p className="text-sm font-bold mt-2 text-slate-800">
                Ref: {data.orderNumber || data.workOrderNumber || data.poNumber || data.dispatchNumber || data.id}
              </p>
              <p className="text-slate-500 mt-0.5">Date: {data.orderDate || data.startDate || data.dispatchDate || new Date().toISOString().slice(0, 10)}</p>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-4 my-4 p-3 bg-slate-50 rounded border border-slate-200">
            <div>
              <p className="font-semibold text-slate-700">Client / Party Details:</p>
              <p className="font-bold text-slate-900 mt-0.5">{data.customerName || data.supplierName || "Internal Production"}</p>
              <p className="text-slate-500">{data.customerEmail || data.deliveryAddress || "Standard Delivery Terms"}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-slate-700">Status & Terms:</p>
              <p className="font-bold text-slate-900 mt-0.5">Status: {data.status}</p>
              <p className="text-slate-500">Priority: {data.priority || "Normal"}</p>
            </div>
          </div>

          {/* Items Table */}
          {data.items && (
            <table className="w-full border-collapse mt-4 text-left border border-slate-300">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-300 font-semibold text-slate-700">
                  <th className="p-2 border-r border-slate-300">#</th>
                  <th className="p-2 border-r border-slate-300">Description / Product SKU</th>
                  <th className="p-2 border-r border-slate-300 text-right">Qty</th>
                  <th className="p-2 border-r border-slate-300 text-right">Unit Price</th>
                  <th className="p-2 text-right">Total ($)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {data.items.map((item: any, idx: number) => (
                  <tr key={idx}>
                    <td className="p-2 border-r border-slate-200">{idx + 1}</td>
                    <td className="p-2 border-r border-slate-200">
                      <span className="font-semibold">{item.productName || item.name}</span>
                      <p className="text-slate-500 text-[10px]">{item.sku || item.specifications || "-"}</p>
                    </td>
                    <td className="p-2 border-r border-slate-200 text-right">{item.quantity || item.qty}</td>
                    <td className="p-2 border-r border-slate-200 text-right">${(item.unitPrice || item.estCost || 0).toLocaleString()}</td>
                    <td className="p-2 text-right font-medium">
                      ${((item.quantity || item.qty || 1) * (item.unitPrice || item.estCost || 0)).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* Summary / Total Footer */}
          <div className="flex justify-between items-end mt-6 pt-4 border-t border-slate-300">
            <div>
              <p className="font-semibold text-slate-700">Authorized Signatory</p>
              <div className="h-10 border-b border-slate-400 w-48 mt-2" />
              <p className="text-[10px] text-slate-500 mt-1">Computer Generated FactoryOS Document</p>
            </div>
            <div className="text-right space-y-1">
              <p className="text-slate-600">Subtotal: <span className="font-semibold">${(data.subtotal || data.totalEstCost || 0).toLocaleString()}</span></p>
              {data.taxAmount && <p className="text-slate-600">Tax (GST 18%): <span className="font-semibold">${data.taxAmount.toLocaleString()}</span></p>}
              <p className="text-base font-bold text-slate-900 border-t border-slate-300 pt-1 mt-1">
                Grand Total: ${(data.grandTotal || data.subtotal || data.totalEstCost || 0).toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex justify-end gap-3 pt-2">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 transition"
          >
            <Printer className="h-4 w-4" />
            Print Document
          </button>
          <button
            onClick={handleDownloadPdf}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 text-white px-4 py-2 text-xs font-medium hover:bg-blue-500 transition shadow-xs"
          >
            <Download className="h-4 w-4" />
            Download PDF
          </button>
        </div>
      </div>
    </Modal>
  );
};
