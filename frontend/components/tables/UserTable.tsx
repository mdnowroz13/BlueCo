'use client';

import { Suspense } from 'react';
import { useUsers } from '../../hooks/queries/useUsers';
import { useApiMutation } from '../../hooks/useApiMutation';
import { useTableState } from '../../hooks/useTableState';
import { queryKeys } from '../../lib/queryKeys';
import RoleShell from '../RoleShell';
import DataTable, { ColumnDef } from '../DataTable';
import TableSkeleton from '../TableSkeleton';
import { TableErrorBoundary } from '../TableErrorBoundary';
import TableFilters from '../TableFilters';
import { TableActions, type ActionDefinition } from '../TableActions';

interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
}

const columns: ColumnDef<User>[] = [
  { key: 'name', header: 'Name' },
  { key: 'email', header: 'Email Address' },
  {
    key: 'role',
    header: 'System Role',
    render: (row) => (
      <span className="uppercase tracking-widest text-[10px] font-bold text-cyan-300 bg-cyan-300/10 px-2 py-1 rounded-full">
        {row.role.replace('_', ' ')}
      </span>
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
        {row.isActive ? 'Active' : 'Suspended'}
      </span>
    ),
  },
];

function UserTableContent() {
  const { search, queryFilters, setSearch } = useTableState();
  const { data: rawData, isLoading, isError, error, refetch } = useUsers(queryFilters);

  const data: User[] = Array.isArray(rawData) ? rawData : rawData?.data || [];

  const suspendMutation = useApiMutation({
    endpoint: '/super-admin/users',
    method: 'delete',
    invalidateKeys: [queryKeys.users.all],
    successMessage: 'User suspended successfully.',
  });

  const filteredData = data.filter(
    (item) =>
      item.name?.toLowerCase().includes(search.toLowerCase()) ||
      item.email?.toLowerCase().includes(search.toLowerCase())
  );

  const actions: ActionDefinition<User>[] = [
    {
      type: 'edit',
      onClick: (row) => {
        // Placeholder for future modal/page
        console.log('Edit user', row._id);
      },
      permission: 'users:write',
    },
    {
      type: 'suspend',
      label: 'Suspend',
      onClick: (row) => suspendMutation.mutate(row._id as any),
      permission: 'users:write',
      hidden: (row) => !row.isActive,
    },
  ];

  if (isError) {
    return (
      <div className="bg-white/[0.04] rounded-3xl border border-white/10 p-20 flex flex-col items-center">
        <p className="text-slate-400 font-bold">{error?.message || 'Failed to load users.'}</p>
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
        searchPlaceholder="Search users by name or email..."
      />
      <DataTable
        columns={columns}
        rows={filteredData}
        loading={isLoading}
        emptyMessage="No users found matching your search."
        renderActions={(row) => <TableActions row={row} actions={actions} />}
      />
    </>
  );
}

export default function UserTable() {
  return (
    <RoleShell role="super_admin" title="Platform Users">
      <div className="mb-6">
        <h2 className="text-2xl font-black">All Platform Users</h2>
        <p className="text-sm text-slate-400 mt-1">Cross-tenant view of every registered user.</p>
      </div>
      <TableErrorBoundary>
        <Suspense fallback={<TableSkeleton columns={4} rows={5} />}>
          <UserTableContent />
        </Suspense>
      </TableErrorBoundary>
    </RoleShell>
  );
}
