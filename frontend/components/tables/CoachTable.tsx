'use client';

import { Suspense } from 'react';
import { useCoaches } from '../../hooks/queries/useCoaches';
import { useApiMutation } from '../../hooks/useApiMutation';
import { useTableState } from '../../hooks/useTableState';
import { queryKeys } from '../../lib/queryKeys';
import RoleShell from '../RoleShell';
import DataTable, { ColumnDef } from '../DataTable';
import TableSkeleton from '../TableSkeleton';
import { TableErrorBoundary } from '../TableErrorBoundary';
import TableFilters from '../TableFilters';
import { TableActions, type ActionDefinition } from '../TableActions';

interface Coach {
  _id: string;
  name: string;
  email: string;
  specialization: string;
  isActive: boolean;
}

const columns: ColumnDef<Coach>[] = [
  { key: 'name', header: 'Coach Name' },
  { key: 'email', header: 'Email Address' },
  {
    key: 'specialization',
    header: 'Specialization',
    render: (row) => (
      <span className="capitalize">{row.specialization || 'General Training'}</span>
    ),
  },
  {
    key: 'isActive',
    header: 'Status',
    render: (row) => (
      <span
        className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-semibold ${
          row.isActive
            ? 'bg-emerald-400/10 text-emerald-400'
            : 'bg-red-400/10 text-red-400'
        }`}
      >
        {row.isActive ? 'Active' : 'Inactive'}
      </span>
    ),
  },
];

function CoachTableContent() {
  const { search, queryFilters, setSearch } = useTableState();
  const { data: rawData, isLoading, isError, error, refetch } = useCoaches(queryFilters);

  const data: Coach[] = Array.isArray(rawData) ? rawData : rawData?.data || [];

  const deleteMutation = useApiMutation({
    endpoint: '/coaches',
    method: 'delete',
    invalidateKeys: [queryKeys.coaches.all],
    successMessage: 'Coach removed successfully.',
  });

  const filteredData = data.filter(
    (item) =>
      item.name?.toLowerCase().includes(search.toLowerCase()) ||
      item.email?.toLowerCase().includes(search.toLowerCase())
  );

  const actions: ActionDefinition<Coach>[] = [
    {
      type: 'view',
      label: 'Profile',
      onClick: (row) => {
        console.log('View coach', row._id);
      },
    },
    {
      type: 'edit',
      onClick: (row) => {
        console.log('Edit coach', row._id);
      },
      permission: 'coaches:write',
    },
    {
      type: 'suspend',
      label: 'Deactivate',
      onClick: (row) => deleteMutation.mutate(row._id as any),
      permission: 'coaches:write',
      hidden: (row) => !row.isActive,
    },
  ];

  if (isError) {
    return (
      <div className="bg-white/[0.04] rounded-3xl border border-white/10 p-20 flex flex-col items-center">
        <p className="text-slate-400 font-bold">{error?.message || 'Failed to load coaches.'}</p>
        <button
          onClick={() => refetch()}
          className="mt-4 rounded-xl bg-cyan-300/10 px-5 py-2.5 text-sm font-bold text-cyan-300 hover:bg-cyan-300/20 transition"
        >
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
        searchPlaceholder="Search coaches by name or email..."
      />
      <DataTable
        columns={columns}
        rows={filteredData}
        loading={isLoading}
        emptyMessage="No coaches found."
        renderActions={(row) => <TableActions row={row} actions={actions} />}
      />
    </>
  );
}

export default function CoachTable() {
  return (
    <RoleShell role="academy_admin" title="Coaches & Staff">
      <div className="mb-6">
        <h2 className="text-2xl font-black">Academy Coaches</h2>
        <p className="text-sm text-slate-400 mt-1">
          Manage all coaches operating within your academy.
        </p>
      </div>
      <TableErrorBoundary>
        <Suspense fallback={<TableSkeleton columns={4} rows={5} />}>
          <CoachTableContent />
        </Suspense>
      </TableErrorBoundary>
    </RoleShell>
  );
}
