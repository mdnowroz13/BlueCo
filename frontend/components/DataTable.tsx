import type { ReactNode } from 'react';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';

export interface ColumnDef<T = any> {
  key: string;
  header: string;
  render?: (row: T) => ReactNode;
  sortable?: boolean; // Future support
}

export interface DataTableProps<T = any> {
  columns: ColumnDef<T>[];
  rows: T[];
  loading?: boolean;
  emptyMessage?: string;
  
  // Search & Filters
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  searchPlaceholder?: string;

  // Pagination (Server-side architecture)
  page?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;

  // Action Buttons
  renderActions?: (row: T) => ReactNode;
}

export default function DataTable<T extends Record<string, any>>({
  columns,
  rows,
  loading,
  emptyMessage,
  searchQuery,
  onSearchChange,
  searchPlaceholder = 'Search...',
  page,
  totalPages,
  onPageChange,
  renderActions,
}: DataTableProps<T>) {
  return (
    <div className="flex flex-col gap-4">
      {/* Table Controls */}
      {onSearchChange && (
        <div className="flex items-center justify-between gap-4">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              value={searchQuery || ''}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full rounded-2xl border border-white/10 bg-white/5 py-2 pl-10 pr-4 text-sm text-white placeholder-slate-400 outline-none focus:border-cyan-300 transition"
            />
          </div>
        </div>
      )}

      {/* Table Wrapper */}
      <div className="overflow-x-auto rounded-3xl border border-white/10 bg-white/[0.04]">
        <table className="min-w-full divide-y divide-white/5 text-left text-sm text-slate-300">
          <thead className="bg-white/[0.02] text-[11px] font-black uppercase tracking-[0.15em] text-slate-400">
            <tr>
              {columns.map((col) => (
                <th key={col.key} className="px-6 py-4">
                  {col.header}
                </th>
              ))}
              {renderActions && <th className="px-6 py-4 text-right">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {loading ? (
              // Loading Skeleton
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={`skeleton-${i}`}>
                  {columns.map((col) => (
                    <td key={col.key} className="px-6 py-4">
                      <div className="h-4 w-3/4 animate-pulse rounded bg-white/10" />
                    </td>
                  ))}
                  {renderActions && (
                    <td className="px-6 py-4">
                      <div className="h-4 w-12 animate-pulse rounded bg-white/10 ml-auto" />
                    </td>
                  )}
                </tr>
              ))
            ) : rows.length > 0 ? (
              // Actual Data Rows
              rows.map((row, rowIndex) => (
                <tr key={row.id || row._id || rowIndex} className="hover:bg-white/[0.02] transition-colors">
                  {columns.map((col) => (
                    <td key={col.key} className="px-6 py-4 align-middle font-medium text-white">
                      {col.render ? col.render(row) : row[col.key] ?? '-'}
                    </td>
                  ))}
                  {renderActions && (
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end items-center gap-2">
                        {renderActions(row)}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              // Empty State
              <tr>
                <td colSpan={columns.length + (renderActions ? 1 : 0)} className="px-6 py-12 text-center">
                  <div className="flex flex-col items-center justify-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-xs font-black text-slate-400">
                      PG
                    </span>
                    <span className="text-slate-400">{emptyMessage ?? 'No records found.'}</span>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination (Server-Side Ready) */}
      {totalPages !== undefined && totalPages > 1 && onPageChange && (
        <div className="flex items-center justify-between text-sm font-semibold text-slate-400 px-2">
          <span>
            Page {page} of {totalPages}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => page && page > 1 && onPageChange(page - 1)}
              disabled={!page || page <= 1}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-50 transition"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => page && page < totalPages && onPageChange(page + 1)}
              disabled={!page || page >= totalPages}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-50 transition"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
