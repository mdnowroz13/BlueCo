'use client';

import { Suspense } from 'react';
import { useLogs } from '../../hooks/queries/useLogs';
import { useTableState } from '../../hooks/useTableState';
import RoleShell from '../RoleShell';
import DataTable, { ColumnDef } from '../DataTable';
import TableSkeleton from '../TableSkeleton';
import { TableErrorBoundary } from '../TableErrorBoundary';
import TableFilters from '../TableFilters';
import { exportData } from '../../lib/export';
import { useToast } from '../../context/ToastContext';

interface AuditLog {
  _id: string;
  action: string;
  entity: string;
  userId: string;
  userName?: string;
  details?: string;
  createdAt: string;
}

const levelColors: Record<string, string> = {
  academy_creation: 'bg-emerald-400/10 text-emerald-400',
  academy_update: 'bg-blue-400/10 text-blue-400',
  academy_delete: 'bg-red-400/10 text-red-400',
  user_creation: 'bg-cyan-400/10 text-cyan-400',
  user_deletion: 'bg-red-400/10 text-red-400',
  role_update: 'bg-amber-400/10 text-amber-400',
  default: 'bg-white/10 text-slate-300',
};

const columns: ColumnDef<AuditLog>[] = [
  {
    key: 'action',
    header: 'Action',
    render: (row) => (
      <span className={`inline-flex items-center rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-wider ${levelColors[row.action] || levelColors.default}`}>
        {row.action?.replace(/_/g, ' ') || 'Unknown'}
      </span>
    ),
  },
  { key: 'entity', header: 'Entity' },
  {
    key: 'userName',
    header: 'Performed By',
    render: (row) => row.userName || row.userId?.substring(0, 8) || 'System',
  },
  {
    key: 'details',
    header: 'Details',
    render: (row) => (
      <span className="max-w-[200px] truncate block text-slate-400">
        {row.details || '—'}
      </span>
    ),
  },
  {
    key: 'createdAt',
    header: 'Timestamp',
    render: (row) => {
      const d = new Date(row.createdAt);
      return `${d.toLocaleDateString()} ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    },
  },
];

function LogTableContent() {
  const { search, queryFilters, setSearch } = useTableState();
  const { data: rawData, isLoading, isError, error, refetch } = useLogs(queryFilters);
  const toast = useToast();

  const data: AuditLog[] = Array.isArray(rawData) ? rawData : rawData?.data || [];

  const filteredData = data.filter((item) =>
    [item.action, item.entity, item.userName, item.details]
      .join(' ')
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleExport = async () => {
    if (!filteredData.length) {
      toast.warning('No log entries to export.');
      return;
    }
    const result = await exportData(
      filteredData.map((log) => ({
        Action: log.action,
        Entity: log.entity,
        'Performed By': log.userName || log.userId || 'System',
        Details: log.details || '',
        Timestamp: new Date(log.createdAt).toISOString(),
      })),
      { filename: 'audit-logs.csv', format: 'csv' }
    );
    if (result.success) toast.success('Audit logs exported successfully.');
  };

  if (isError) {
    return (
      <div className="bg-white/[0.04] rounded-3xl border border-white/10 p-20 flex flex-col items-center">
        <p className="text-slate-400 font-bold">{error?.message || 'Failed to load logs.'}</p>
        <button onClick={() => refetch()} className="mt-4 rounded-xl bg-cyan-300/10 px-5 py-2.5 text-sm font-bold text-cyan-300 hover:bg-cyan-300/20 transition">
          Retry
        </button>
      </div>
    );
  }

  return (
    <>
      <TableFilters
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search logs by action, entity, or user..."
        extraFilters={
          <button
            type="button"
            onClick={handleExport}
            className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-slate-200 hover:bg-white/10 transition"
          >
            Export CSV
          </button>
        }
      />
      <DataTable
        columns={columns}
        rows={filteredData}
        loading={isLoading}
        emptyMessage="No audit log entries found."
      />
    </>
  );
}

export default function LogTable() {
  return (
    <RoleShell role="super_admin" title="System Audit Logs">
      <div className="mb-6">
        <h2 className="text-2xl font-black">Audit Trail</h2>
        <p className="text-sm text-slate-400 mt-1">
          Immutable log of every critical platform action for compliance and security observability.
        </p>
      </div>
      <TableErrorBoundary>
        <Suspense fallback={<TableSkeleton columns={5} rows={8} />}>
          <LogTableContent />
        </Suspense>
      </TableErrorBoundary>
    </RoleShell>
  );
}
