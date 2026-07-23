import React, { useState } from "react";
import { FolderOpen, FileText, Download, Upload, Plus, FileSpreadsheet, Lock } from "lucide-react";
import { useERPData } from "../../context/ERPDataContext";
import { Modal } from "../common/Modal";

export const DocumentManagementView: React.FC = () => {
  const { documents, addDocument } = useERPData();
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [docTitle, setDocTitle] = useState("");
  const [docCategory, setDocCategory] = useState("Engineering CAD");

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docTitle) return;

    addDocument({
      title: docTitle,
      category: docCategory as any,
      fileName: `${docTitle.toLowerCase().replace(/\s+/g, "_")}.pdf`,
      fileSize: "2.4 MB",
      uploadedBy: "Carlos Rodriguez",
      uploadDate: new Date().toISOString().slice(0, 10),
      version: "v1.0",
      confidential: true,
    });

    setIsUploadOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            Engineering Vault & Document Control
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            CAD blueprints, machine operation manuals, ISO standard procedure certificates & invoices.
          </p>
        </div>

        <button
          onClick={() => setIsUploadOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 transition shadow-xs"
        >
          <Upload className="h-4 w-4" />
          Upload Engineering File
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {documents.map((d) => (
          <div
            key={d.id}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs"
          >
            <div className="flex items-start justify-between mb-3 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-xs text-slate-900 dark:text-white">{d.title}</h3>
                  <p className="text-[10px] text-slate-400">{d.category} | {d.version}</p>
                </div>
              </div>
              {d.confidential && <Lock className="h-4 w-4 text-amber-500" title="Confidential" />}
            </div>

            <div className="space-y-1 text-xs text-slate-500 dark:text-slate-400 mb-4">
              <p>Filename: <code className="font-mono text-slate-800 dark:text-slate-200">{d.fileName}</code></p>
              <p>Size: {d.fileSize} | Uploaded: {d.uploadDate}</p>
            </div>

            <button className="w-full flex items-center justify-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
              <Download className="h-3.5 w-3.5" /> Download Document
            </button>
          </div>
        ))}
      </div>

      {/* Upload Modal */}
      <Modal isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} title="Upload Vault Document" maxWidth="md">
        <form onSubmit={handleUpload} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 block">
              Document Title
            </label>
            <input
              type="text"
              required
              placeholder="e.g. CNC Machine Maintenance Manual"
              value={docTitle}
              onChange={(e) => setDocTitle(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 block">
              Category
            </label>
            <select
              value={docCategory}
              onChange={(e) => setDocCategory(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white"
            >
              <option value="Engineering CAD">Engineering CAD</option>
              <option value="Machine Manual">Machine Manual</option>
              <option value="Quality Standard">Quality Standard</option>
              <option value="Compliance">Compliance</option>
            </select>
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={() => setIsUploadOpen(false)}
              className="rounded-lg border border-slate-200 dark:border-slate-800 px-4 py-2 text-xs text-slate-600 dark:text-slate-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-blue-600 text-white px-4 py-2 text-xs font-semibold hover:bg-blue-500"
            >
              Store Document
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
