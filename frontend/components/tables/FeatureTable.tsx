'use client';

import { Suspense } from 'react';
import { useFeatures } from '../../hooks/queries/useFeatures';
import { useApiMutation } from '../../hooks/useApiMutation';
import { useTableState } from '../../hooks/useTableState';
import { queryKeys } from '../../lib/queryKeys';
import RoleShell from '../RoleShell';
import DataTable, { ColumnDef } from '../DataTable';
import TableSkeleton from '../TableSkeleton';
import { TableErrorBoundary } from '../TableErrorBoundary';
import TableFilters from '../TableFilters';
import { TableActions, type ActionDefinition } from '../TableActions';

interface Feature {
  _id: string;
  key: string;
  label?: string;
  description?: string;
  enabled: boolean;
  createdAt: string;
}

const columns: ColumnDef<Feature>[] = [
  {
    key: 'key',
    header: 'Feature Key',
    render: (row) => (
      <code className="rounded-lg bg-white/10 px-2 py-1 text-xs font-bold text-cyan-300">
        {row.key}
      </code>
    ),
  },
  {
    key: 'label',
    header: 'Display Name',
    render: (row) => row.label || row.key?.replace(/_/g, ' '),
  },
  {
    key: 'description',
    header: 'Description',
    render: (row) => (
      <span className="max-w-[250px] truncate block text-slate-400">
        {row.description || '—'}
      </span>
    ),
  },
  {
    key: 'enabled',
    header: 'Status',
    render: (row) => (
      <span
        className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-semibold ${
          row.enabled
            ? 'bg-emerald-400/10 text-emerald-400'
            : 'bg-red-400/10 text-red-400'
        }`}
      >
        {row.enabled ? 'Enabled' : 'Disabled'}
      </span>
    ),
  },
];

function FeatureTableContent() {
  const { search, queryFilters, setSearch } = useTableState();
  const { data: rawData, isLoading, isError, error, refetch } = useFeatures();

  const data: Feature[] = Array.isArray(rawData) ? rawData : rawData?.data || [];

  const filteredData = data.filter((item) =>
    [item.key, item.label, item.description]
      .join(' ')
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const actions: ActionDefinition<Feature>[] = [
    {
      type: 'edit',
      label: 'Toggle',
      onClick: (row) => {
        console.log('Toggle feature', row._id, !row.enabled);
      },
      permission: 'features:write',
    },
  ];

  if (isError) {
    return (
      <div className="bg-white/[0.04] rounded-3xl border border-white/10 p-20 flex flex-col items-center">
        <p className="text-slate-400 font-bold">{error?.message || 'Failed to load features.'}</p>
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
        searchPlaceholder="Search features by key or name..."
      />
      <DataTable
        columns={columns}
        rows={filteredData}
        loading={isLoading}
        emptyMessage="No feature flags configured yet."
        renderActions={(row) => <TableActions row={row} actions={actions} />}
      />
    </>
  );
}

export default function FeatureTable() {
  return (
    <RoleShell role="super_admin" title="Feature Permissions">
      <div className="mb-6">
        <h2 className="text-2xl font-black">Feature Flags & Entitlements</h2>
        <p className="text-sm text-slate-400 mt-1">
          Control which modules and capabilities are available across academy tenants.
        </p>
      </div>
      <TableErrorBoundary>
        <Suspense fallback={<TableSkeleton columns={4} rows={5} />}>
          <FeatureTableContent />
        </Suspense>
      </TableErrorBoundary>
    </RoleShell>
  );
}
