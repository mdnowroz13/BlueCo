'use client';

import { Suspense } from 'react';
import { useAcademies } from '../../hooks/queries/useAcademies';
import { useApiMutation } from '../../hooks/useApiMutation';
import { useTableState } from '../../hooks/useTableState';
import { queryKeys } from '../../lib/queryKeys';
import RoleShell from '../RoleShell';
import DataTable, { ColumnDef } from '../DataTable';
import TableSkeleton from '../TableSkeleton';
import { TableErrorBoundary } from '../TableErrorBoundary';
import TableFilters from '../TableFilters';
import { TableActions, type ActionDefinition } from '../TableActions';

interface Academy {
  _id: string;
  name: string;
  status: string;
  createdAt: string;
}

const columns: ColumnDef<Academy>[] = [
  { key: 'name', header: 'Academy Name' },
  {
    key: 'status',
    header: 'Status',
    render: (row) => (
      <span
        className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-semibold ${
          row.status === 'active'
            ? 'bg-emerald-400/10 text-emerald-400'
            : 'bg-white/10 text-slate-300'
        }`}
      >
        {row.status || 'Active'}
      </span>
    ),
  },
  {
    key: 'createdAt',
    header: 'Joined Date',
    render: (row) => new Date(row.createdAt).toLocaleDateString(),
  },
];

function AcademyTableContent() {
  const { search, status, queryFilters, setSearch, setStatus } = useTableState();
  const { data: rawData, isLoading, isError, error, refetch } = useAcademies(queryFilters);

  const data: Academy[] = Array.isArray(rawData) ? rawData : rawData?.data || [];

  const deleteMutation = useApiMutation({
    endpoint: '/super-admin/academies',
    method: 'delete',
    invalidateKeys: [queryKeys.academies.all],
    successMessage: 'Academy removed successfully.',
    errorMessage: 'Failed to remove academy.',
  });

  const filteredData = data.filter((item) => {
    const matchesSearch = item.name?.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = status ? item.status === status : true;
    return matchesSearch && matchesStatus;
  });

  const actions: ActionDefinition<Academy>[] = [
    {
      type: 'view',
      label: 'View',
      onClick: (row) => {
        window.location.href = `/super-admin/academy/${row._id}`;
      },
    },
    {
      type: 'delete',
      onClick: (row) => deleteMutation.mutate(row._id as any),
      permission: 'academies:write',
    },
  ];

  if (isError) {
    return (
      <div className="bg-white/[0.04] rounded-3xl border border-white/10 p-20 flex flex-col items-center">
        <p className="text-slate-400 font-bold">{error?.message || 'Failed to load academies.'}</p>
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
        searchPlaceholder="Search academies by name..."
        status={status}
        onStatusChange={setStatus}
        statusOptions={[
          { label: 'Active', value: 'active' },
          { label: 'Inactive', value: 'inactive' },
        ]}
      />
      <DataTable
        columns={columns}
        rows={filteredData}
        loading={isLoading}
        emptyMessage="No academies found matching your search."
        renderActions={(row) => <TableActions row={row} actions={actions} />}
      />
    </>
  );
}

export default function AcademyTable() {
  return (
    <RoleShell role="super_admin" title="Academies">
      <div className="mb-6">
        <h2 className="text-2xl font-black">Registered Academies</h2>
        <p className="text-sm text-slate-400 mt-1">
          Manage and inspect all academy tenants on the platform.
        </p>
      </div>
      <TableErrorBoundary>
        <Suspense fallback={<TableSkeleton columns={3} rows={5} />}>
          <AcademyTableContent />
        </Suspense>
      </TableErrorBoundary>
    </RoleShell>
  );
}
