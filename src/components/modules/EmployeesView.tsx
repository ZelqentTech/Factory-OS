import React from "react";
import { Users, Mail, Phone, Calendar, Award } from "lucide-react";
import { useERPData } from "../../context/ERPDataContext";

export const EmployeesView: React.FC = () => {
  const { employees } = useERPData();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            Plant Employee & Workforce Directory
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Operator rosters, skills matrix, shift assignments & department profiles.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {employees.map((e) => (
          <div
            key={e.id}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs"
          >
            <div className="flex items-center gap-3 mb-4">
              <img
                src={e.avatar}
                alt={e.name}
                className="h-12 w-12 rounded-full object-cover border-2 border-blue-500/30"
              />
              <div>
                <h3 className="font-bold text-xs text-slate-900 dark:text-white">{e.name}</h3>
                <p className="text-[10px] text-blue-500 font-semibold">{e.role}</p>
                <p className="text-[10px] text-slate-400">{e.department} | Code: {e.employeeCode}</p>
              </div>
            </div>

            <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400 mb-4">
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-slate-400" />
                <span>{e.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5 text-slate-400" />
                <span>Shift: {e.shift}</span>
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 flex justify-between items-center text-xs">
              <span className="text-slate-500">Hourly Rate</span>
              <span className="font-bold text-slate-900 dark:text-white">${e.hourlyRate}/hr</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
