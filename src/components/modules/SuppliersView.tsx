import React from "react";
import { Users, Star, Mail, Phone, MapPin } from "lucide-react";
import { useERPData } from "../../context/ERPDataContext";

export const SuppliersView: React.FC = () => {
  const { suppliers } = useERPData();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            Suppliers & Vendor CRM Directory
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Vendor ratings, quality compliance history, payment terms & contact records.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {suppliers.map((s) => (
          <div
            key={s.id}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs"
          >
            <div className="flex items-start justify-between mb-3 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-500">{s.category}</span>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white mt-0.5">{s.name}</h3>
                <p className="text-xs text-slate-400">Contact Person: {s.contactPerson}</p>
              </div>
              <div className="flex items-center gap-1 bg-amber-500/10 text-amber-600 dark:text-amber-400 px-2 py-1 rounded text-xs font-bold">
                <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                <span>{s.rating} / 5.0</span>
              </div>
            </div>

            <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400 mb-4">
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                <span>{s.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                <span>{s.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                <span>{s.address}</span>
              </div>
            </div>

            <div className="flex justify-between items-center text-xs pt-3 border-t border-slate-200 dark:border-slate-800 font-semibold text-slate-800 dark:text-slate-200">
              <span>Payment Terms: {s.paymentTerms}</span>
              <span className="text-blue-500">Tax ID: {s.taxRegistrationNumber}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
