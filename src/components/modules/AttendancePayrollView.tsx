import React, { useState } from "react";
import { UserCheck, DollarSign, Clock, Download, FileText } from "lucide-react";
import { useERPData } from "../../context/ERPDataContext";
import { useAuth } from "../../context/AuthContext";

export const AttendancePayrollView: React.FC = () => {
  const { employees, attendanceRecords } = useERPData();
  const { factory } = useAuth();
  const currencySymbol = factory.currency || "₹";
  const [selectedMonth, setSelectedMonth] = useState("July 2026");

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            Biometric Attendance & Automated Payroll
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Shift punch logs, overtime multiplier calculation, tax withholding & worker payslips.
          </p>
        </div>
      </div>

      {/* Payroll Summary List */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
          Monthly Plant Payroll Register ({selectedMonth})
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="p-3">Employee</th>
                <th className="p-3">Department</th>
                <th className="p-3">Base Hours</th>
                <th className="p-3">Overtime Hours</th>
                <th className="p-3">Hourly Rate ({currencySymbol})</th>
                <th className="p-3 font-bold text-right">Gross Salary ({currencySymbol})</th>
                <th className="p-3 text-center">Payslip</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {employees.map((e) => {
                const baseHours = 160;
                const otHours = 12;
                const rate = e.hourlyRate ? e.hourlyRate * 20 : 350; // Scale appropriately to INR hourly rate
                const gross = baseHours * rate + otHours * (rate * 1.5);
                return (
                  <tr key={e.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-bold text-slate-900 dark:text-white">
                      {e.name}
                      <span className="block text-[10px] text-slate-400 font-mono">{e.employeeCode}</span>
                    </td>
                    <td className="p-3 text-slate-600 dark:text-slate-300">{e.department}</td>
                    <td className="p-3">{baseHours} hrs</td>
                    <td className="p-3 font-semibold text-amber-500">+{otHours} hrs</td>
                    <td className="p-3">{currencySymbol}{rate}/hr</td>
                    <td className="p-3 text-right font-extrabold text-blue-600 dark:text-blue-400">
                      {currencySymbol}{gross.toLocaleString()}
                    </td>
                    <td className="p-3 text-center">
                      <button
                        title="Download Payslip PDF"
                        className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition inline-flex items-center gap-1"
                      >
                        <Download className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
