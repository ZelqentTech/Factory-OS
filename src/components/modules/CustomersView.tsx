import React from "react";
import { Users, Building, Mail, Phone, DollarSign, FileText } from "lucide-react";
import { useERPData } from "../../context/ERPDataContext";

export const CustomersView: React.FC = () => {
  const { customers } = useERPData();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            Customer CRM & Credit Accounts
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Account balances, credit limits, delivery addresses & sales history.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {customers.map((c) => (
          <div
            key={c.id}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs"
          >
            <div className="flex items-center gap-3 mb-3 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500 font-bold font-mono text-xs">
                {c.code}
              </div>
              <div>
                <h3 className="font-bold text-xs text-slate-900 dark:text-white">{c.companyName}</h3>
                <p className="text-[10px] text-slate-400">Contact: {c.name}</p>
              </div>
            </div>

            <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400 mb-4">
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-slate-400" />
                <span>{c.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-slate-400" />
                <span>{c.phone}</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Credit Limit</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">${c.creditLimit.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Outstanding Balance</span>
                <span className="font-bold text-rose-500">${c.outstandingBalance.toLocaleString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
