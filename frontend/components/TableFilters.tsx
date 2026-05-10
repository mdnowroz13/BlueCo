'use client';

import { Search, Filter, Calendar } from 'lucide-react';
import { ChangeEvent } from 'react';

interface TableFiltersProps {
  search?: string;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;

  status?: string;
  onStatusChange?: (value: string) => void;
  statusOptions?: { label: string; value: string }[];

  dateRange?: { start: string; end: string };
  onDateRangeChange?: (range: { start: string; end: string }) => void;
  
  extraFilters?: React.ReactNode;
}

export default function TableFilters({
  search,
  onSearchChange,
  searchPlaceholder = 'Search...',
  status,
  onStatusChange,
  statusOptions,
  dateRange,
  onDateRangeChange,
  extraFilters,
}: TableFiltersProps) {
  return (
    <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      {onSearchChange !== undefined && (
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            value={search || ''}
            onChange={(e: ChangeEvent<HTMLInputElement>) => onSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-12 pr-4 text-sm font-medium outline-none focus:border-blue-400 transition"
          />
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        {statusOptions && onStatusChange && (
          <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 shadow-sm">
            <Filter size={16} className="text-slate-400" />
            <select
              value={status || ''}
              onChange={(e) => onStatusChange(e.target.value)}
              className="bg-transparent text-sm font-bold text-slate-600 outline-none"
            >
              <option value="">All Statuses</option>
              {statusOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        )}

        {onDateRangeChange && dateRange && (
          <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 shadow-sm">
            <Calendar size={16} className="text-slate-400" />
            <input
              type="date"
              value={dateRange.start}
              onChange={(e) => onDateRangeChange({ ...dateRange, start: e.target.value })}
              className="bg-transparent text-sm font-bold text-slate-600 outline-none max-w-[120px]"
            />
            <span className="text-slate-300">-</span>
            <input
              type="date"
              value={dateRange.end}
              onChange={(e) => onDateRangeChange({ ...dateRange, end: e.target.value })}
              className="bg-transparent text-sm font-bold text-slate-600 outline-none max-w-[120px]"
            />
          </div>
        )}
        
        {extraFilters}
      </div>
    </div>
  );
}
