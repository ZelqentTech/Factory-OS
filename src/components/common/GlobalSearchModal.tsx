import React, { useState, useEffect, useMemo } from "react";
import { Search, Package, Cpu, ShoppingCart, Users, Warehouse, FileText, ArrowRight, X } from "lucide-react";
import { useERPData } from "../../context/ERPDataContext";

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateModule: (moduleKey: string) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onNavigateModule,
}) => {
  const { orders, machines, inventory, customers, suppliers, boms, employees } = useERPData();
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    const list: { id: string; title: string; subtitle: string; category: string; icon: any; module: string }[] = [];

    // Search Orders
    orders.forEach((o) => {
      if (o.orderNumber.toLowerCase().includes(q) || o.customerName.toLowerCase().includes(q)) {
        list.push({
          id: o.id,
          title: `${o.orderNumber} - ${o.customerName}`,
          subtitle: `Status: ${o.status} | Total: $${o.grandTotal.toLocaleString()}`,
          category: "Sales Orders",
          icon: ShoppingCart,
          module: "orders",
        });
      }
    });

    // Search Machines
    machines.forEach((m) => {
      if (m.name.toLowerCase().includes(q) || m.code.toLowerCase().includes(q)) {
        list.push({
          id: m.id,
          title: `${m.code}: ${m.name}`,
          subtitle: `Status: ${m.status} | OEE: ${m.oeePercent}%`,
          category: "Machines",
          icon: Cpu,
          module: "machines",
        });
      }
    });

    // Search Inventory
    inventory.forEach((i) => {
      if (i.name.toLowerCase().includes(q) || i.sku.toLowerCase().includes(q)) {
        list.push({
          id: i.id,
          title: `${i.sku}: ${i.name}`,
          subtitle: `Stock: ${i.availableStock} ${i.unit} | Location: ${i.rackLocation}`,
          category: "Inventory",
          icon: Package,
          module: "inventory",
        });
      }
    });

    // Search Customers
    customers.forEach((c) => {
      if (c.name.toLowerCase().includes(q) || c.companyName.toLowerCase().includes(q)) {
        list.push({
          id: c.id,
          title: c.companyName,
          subtitle: `Contact: ${c.email} | Balance: $${c.outstandingBalance.toLocaleString()}`,
          category: "Customers",
          icon: Users,
          module: "customers",
        });
      }
    });

    // Search Suppliers
    suppliers.forEach((s) => {
      if (s.name.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)) {
        list.push({
          id: s.id,
          title: s.name,
          subtitle: `Category: ${s.category} | Rating: ${s.rating}/5`,
          category: "Suppliers",
          icon: Warehouse,
          module: "suppliers",
        });
      }
    });

    return list.slice(0, 10);
  }, [query, orders, machines, inventory, customers, suppliers, boms, employees]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-xl rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
        {/* Search Input Bar */}
        <div className="flex items-center border-b border-slate-200 dark:border-slate-800 px-4 py-3">
          <Search className="h-5 w-5 text-slate-400 shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Search everywhere (Orders, Machines, Inventory, SKUs, Customers)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full border-none bg-transparent px-3 py-1 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
          />
          <kbd className="hidden sm:inline-block rounded border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-500 font-mono">
            ESC
          </kbd>
        </div>

        {/* Search Results List */}
        <div className="max-h-96 overflow-y-auto p-2">
          {query.trim() === "" ? (
            <div className="p-8 text-center text-xs text-slate-400">
              Type any keyword to search across FactoryOS 360 database records
            </div>
          ) : results.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-400">
              No matching records found for "{query}"
            </div>
          ) : (
            results.map((r) => {
              const Icon = r.icon;
              return (
                <button
                  key={`${r.category}-${r.id}`}
                  onClick={() => {
                    onNavigateModule(r.module);
                    onClose();
                  }}
                  className="w-full flex items-center justify-between rounded-lg p-3 text-left hover:bg-slate-100 dark:hover:bg-slate-800/80 transition group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block">
                        {r.category}
                      </span>
                      <p className="text-xs font-medium text-slate-900 dark:text-white group-hover:text-blue-500 transition">
                        {r.title}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {r.subtitle}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 opacity-0 group-hover:opacity-100 group-hover:text-blue-500 transition" />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
