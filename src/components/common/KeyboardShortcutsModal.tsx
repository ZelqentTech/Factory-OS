import React from "react";
import { Modal } from "./Modal";
import { Command, Sparkles, QrCode, Search, Moon } from "lucide-react";

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const KeyboardShortcutsModal: React.FC<KeyboardShortcutsModalProps> = ({
  isOpen,
  onClose,
}) => {
  const shortcuts = [
    { key: "⌘ + K / Ctrl + K", description: "Open Global Search Everywhere", icon: Search },
    { key: "⌘ + J / Ctrl + J", description: "Toggle AI Factory Copilot", icon: Sparkles },
    { key: "⌘ + B / Ctrl + B", description: "Open Barcode & QR Code Scanner", icon: QrCode },
    { key: "⌘ + D / Ctrl + D", description: "Toggle Light / Dark Mode", icon: Moon },
    { key: "Esc", description: "Close Modals / Drawers", icon: Command },
    { key: "?", description: "Show Keyboard Shortcuts Guide", icon: Command },
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Keyboard Shortcuts Guide" maxWidth="md">
      <div className="flex flex-col gap-3">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          FactoryOS 360 is optimized for rapid keyboard navigation across the plant floor.
        </p>
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {shortcuts.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.key} className="flex items-center justify-between py-2.5">
                <div className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-200 font-medium">
                  <Icon className="h-4 w-4 text-slate-400" />
                  {s.description}
                </div>
                <kbd className="rounded border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 px-2 py-1 text-[10px] font-mono font-semibold text-slate-700 dark:text-slate-300">
                  {s.key}
                </kbd>
              </div>
            );
          })}
        </div>
      </div>
    </Modal>
  );
};
