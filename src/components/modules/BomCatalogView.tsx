import React, { useState } from "react";
import { Boxes, Plus, Layers, DollarSign, Clock, ChevronDown, ChevronRight, FileText } from "lucide-react";
import { useERPData } from "../../context/ERPDataContext";
import { ProductBOM } from "../../types";
import { Modal } from "../common/Modal";

export const BomCatalogView: React.FC = () => {
  const { boms, inventory, addBom } = useERPData();
  const [selectedBom, setSelectedBom] = useState<ProductBOM>(boms[0]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New BOM state
  const [prodName, setProdName] = useState("");
  const [sku, setSku] = useState("");
  const [category, setCategory] = useState("Office Furniture");
  const [sellingPrice, setSellingPrice] = useState(499);

  const handleCreateBom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName || !sku) return;

    addBom({
      productId: `PROD-${Date.now().toString().slice(-4)}`,
      productName: prodName,
      sku,
      category,
      version: "v1.0",
      items: [
        {
          id: `BI-${Date.now()}`,
          materialId: inventory[0]?.id || "MAT-001",
          materialName: inventory[0]?.name || "European Oak Top Panel",
          sku: inventory[0]?.sku || "RAW-OAK-160",
          requiredQuantity: 1,
          unit: "Pcs",
          unitCost: inventory[0]?.unitCost || 85,
          totalCost: inventory[0]?.unitCost || 85,
          wastePercentage: 2,
        },
      ],
      steps: [
        {
          stepNumber: 1,
          name: "Initial CNC Precision Cutting",
          workCenter: "Cut Section",
          estimatedMinutes: 30,
          costPerHour: 45,
        },
      ],
      totalMaterialCost: inventory[0]?.unitCost || 85,
      totalLaborCost: 22.5,
      estimatedManufacturingTimeMinutes: 30,
      totalUnitCost: (inventory[0]?.unitCost || 85) + 22.5,
      sellingPrice: Number(sellingPrice),
      marginPercent: Math.round(
        ((sellingPrice - ((inventory[0]?.unitCost || 85) + 22.5)) / sellingPrice) * 100
      ),
      image: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&w=400&q=80",
    });

    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            Engineering BOM Catalog & Cost Roll-up
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Multi-level Bill of Materials hierarchy, raw material requirements, labor rate roll-up & profit margins.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 transition shadow-xs"
        >
          <Plus className="h-4 w-4" />
          Create Product BOM
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Product List */}
        <div className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
            Product Masters ({boms.length})
          </span>
          {boms.map((b) => (
            <div
              key={b.id}
              onClick={() => setSelectedBom(b)}
              className={`p-4 rounded-xl border cursor-pointer transition ${
                selectedBom.id === b.id
                  ? "border-blue-500 bg-blue-50/50 dark:bg-blue-950/30 shadow-xs"
                  : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300"
              }`}
            >
              <div className="flex items-center gap-3">
                {b.image ? (
                  <img src={b.image} alt={b.productName} className="h-12 w-12 rounded-lg object-cover border border-slate-200 dark:border-slate-700" />
                ) : (
                  <div className="h-12 w-12 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center font-bold">
                    <Boxes className="h-6 w-6" />
                  </div>
                )}
                <div>
                  <h3 className="font-bold text-xs text-slate-900 dark:text-white">{b.productName}</h3>
                  <p className="text-[10px] text-slate-400">SKU: {b.sku} | {b.version}</p>
                  <p className="text-xs font-bold text-blue-600 dark:text-blue-400 mt-1">
                    Selling Price: ${b.sellingPrice} (Margin: {b.marginPercent}%)
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right: BOM Breakdown Inspector */}
        {selectedBom && (
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
              <div className="flex items-start justify-between border-b border-slate-200 dark:border-slate-800 pb-4 mb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-500">
                    BOM Version {selectedBom.version}
                  </span>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                    {selectedBom.productName}
                  </h2>
                  <p className="text-xs text-slate-500">SKU: {selectedBom.sku} | Category: {selectedBom.category}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-400 block">Unit Cost Roll-up</span>
                  <span className="text-xl font-extrabold text-slate-900 dark:text-white">
                    ${selectedBom.totalUnitCost.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Material Breakdown Table */}
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                  <Boxes className="h-4 w-4 text-blue-500" />
                  Required Raw Materials & Components
                </h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 border-b border-slate-200 dark:border-slate-800">
                      <tr>
                        <th className="p-2.5">Material Component</th>
                        <th className="p-2.5">Required Qty</th>
                        <th className="p-2.5">Unit Cost ($)</th>
                        <th className="p-2.5">Waste Buffer</th>
                        <th className="p-2.5 text-right">Subtotal ($)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      {selectedBom.items.map((item) => (
                        <tr key={item.id}>
                          <td className="p-2.5 font-semibold text-slate-900 dark:text-white">
                            {item.materialName}
                            <span className="block text-[10px] text-slate-400 font-mono">{item.sku}</span>
                          </td>
                          <td className="p-2.5">{item.requiredQuantity} {item.unit}</td>
                          <td className="p-2.5">${item.unitCost}</td>
                          <td className="p-2.5 text-slate-400">+{item.wastePercentage}%</td>
                          <td className="p-2.5 text-right font-bold text-slate-800 dark:text-slate-200">
                            ${item.totalCost.toFixed(2)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Manufacturing Steps */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-purple-500" />
                  Manufacturing Labor Routing Steps
                </h4>
                <div className="space-y-2">
                  {selectedBom.steps.map((st) => (
                    <div
                      key={st.stepNumber}
                      className="flex items-center justify-between p-3 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 text-xs"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 text-white font-bold text-[10px]">
                          {st.stepNumber}
                        </span>
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white">{st.name}</p>
                          <p className="text-[10px] text-slate-400">Work Center: {st.workCenter}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-slate-800 dark:text-slate-200">{st.estimatedMinutes} mins</p>
                        <p className="text-[10px] text-slate-400">${st.costPerHour}/hr labor rate</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add BOM Modal */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Create Product BOM Master" maxWidth="md">
        <form onSubmit={handleCreateBom} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 block">
              Product Title
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Ergonomic Office Desk"
              value={prodName}
              onChange={(e) => setProdName(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 block">
                SKU Code
              </label>
              <input
                type="text"
                required
                placeholder="DSK-101"
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 block">
                Target Selling Price ($)
              </label>
              <input
                type="number"
                value={sellingPrice}
                onChange={(e) => setSellingPrice(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="rounded-lg border border-slate-200 dark:border-slate-800 px-4 py-2 text-xs text-slate-600 dark:text-slate-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-blue-600 text-white px-4 py-2 text-xs font-semibold hover:bg-blue-500"
            >
              Save BOM Structure
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
