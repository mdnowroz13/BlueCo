'use client';

import { Suspense, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../../lib/api';
import { queryKeys } from '../../lib/queryKeys';
import { useTableState } from '../../hooks/useTableState';
import { exportData } from '../../lib/export';
import { useToast } from '../../context/ToastContext';
import RoleShell from '../RoleShell';
import DataTable, { ColumnDef } from '../DataTable';
import TableSkeleton from '../TableSkeleton';
import { TableErrorBoundary } from '../TableErrorBoundary';
import TableFilters from '../TableFilters';

interface ReportMetrics {
  totalStudents: number;
  totalCoaches: number;
  totalRevenue: number;
  attendanceRate: number;
  pendingPayments: number;
}

interface ReportRow {
  _id: string;
  metric: string;
  value: string;
  trend: string;
}

const columns: ColumnDef<ReportRow>[] = [
  {
    key: 'metric',
    header: 'Metric',
    render: (row) => <span className="font-bold text-white">{row.metric}</span>,
  },
  {
    key: 'value',
    header: 'Current Value',
    render: (row) => <span className="text-cyan-300 font-bold">{row.value}</span>,
  },
  {
    key: 'trend',
    header: 'Trend',
    render: (row) => (
      <span className={`inline-flex items-center rounded-full px-2 py-1 text-[10px] font-bold ${
        row.trend === 'up' ? 'bg-emerald-400/10 text-emerald-400' : 'bg-red-400/10 text-red-400'
      }`}>
        {row.trend === 'up' ? '↑ Growing' : '↓ Declining'}
      </span>
    ),
  },
];

function ReportTableContent() {
  const { search, queryFilters, setSearch } = useTableState();
  const toast = useToast();

  // Use dashboard endpoint to generate report metrics
  const { data: rawData, isLoading, isError, error, refetch } = useQuery({
    queryKey: queryKeys.dashboard.summary('academy_admin'),
    queryFn: async () => {
      const { data } = await api.get('/dashboard');
      return data;
    },
  });

  const reportRows: ReportRow[] = useMemo(() => {
    if (!rawData) return [];
    return [
      { _id: '1', metric: 'Total Students', value: String(rawData.totalStudents || 0), trend: 'up' },
      { _id: '2', metric: 'Total Coaches', value: String(rawData.totalCoaches || 0), trend: 'up' },
      { _id: '3', metric: 'Total Revenue', value: `₹${(rawData.totalRevenue || 0).toLocaleString()}`, trend: 'up' },
      { _id: '4', metric: 'Attendance Rate', value: `${rawData.attendanceRate || 0}%`, trend: rawData.attendanceRate >= 80 ? 'up' : 'down' },
      { _id: '5', metric: 'Pending Payments', value: String(rawData.pendingPayments || 0), trend: rawData.pendingPayments > 5 ? 'down' : 'up' },
      { _id: '6', metric: 'Active Batches', value: String(rawData.totalBatches || 0), trend: 'up' },
    ];
  }, [rawData]);

  const filteredRows = reportRows.filter((row) =>
    row.metric.toLowerCase().includes(search.toLowerCase())
  );

  const handleExport = async () => {
    if (!filteredRows.length) {
      toast.warning('No report data to export.');
      return;
    }
    const result = await exportData(
      filteredRows.map((row) => ({
        Metric: row.metric,
        Value: row.value,
        Trend: row.trend,
      })),
      { filename: 'academy-report.csv', format: 'csv' }
    );
    if (result.success) toast.success('Report exported successfully.');
  };

  if (isError) {
    return (
      <div className="bg-white/[0.04] rounded-3xl border border-white/10 p-20 flex flex-col items-center">
        <p className="text-slate-400 font-bold">{error?.message || 'Failed to generate report.'}</p>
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
        searchPlaceholder="Filter metrics..."
        extraFilters={
          <button
            type="button"
            onClick={handleExport}
            className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-slate-200 hover:bg-white/10 transition"
          >
            Export Report
          </button>
        }
      />
      <DataTable
        columns={columns}
        rows={filteredRows}
        loading={isLoading}
        emptyMessage="No report data available."
      />
    </>
  );
}

export default function ReportTable() {
  return (
    <RoleShell role="academy_admin" title="Academy Reports">
      <div className="mb-6">
        <h2 className="text-2xl font-black">Performance Report</h2>
        <p className="text-sm text-slate-400 mt-1">
          Key operational metrics and trend analysis for your academy.
        </p>
      </div>
      <TableErrorBoundary>
        <Suspense fallback={<TableSkeleton columns={3} rows={6} />}>
          <ReportTableContent />
        </Suspense>
      </TableErrorBoundary>
    </RoleShell>
  );
}
