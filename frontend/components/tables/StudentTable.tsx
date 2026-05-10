'use client';

import { Suspense } from 'react';
import { useStudents } from '../../hooks/queries/useStudents';
import { useApiMutation } from '../../hooks/useApiMutation';
import { useTableState } from '../../hooks/useTableState';
import { queryKeys } from '../../lib/queryKeys';
import RoleShell from '../RoleShell';
import DataTable, { ColumnDef } from '../DataTable';
import TableSkeleton from '../TableSkeleton';
import { TableErrorBoundary } from '../TableErrorBoundary';
import TableFilters from '../TableFilters';
import { TableActions, type ActionDefinition } from '../TableActions';
import { type Role } from '../../lib/auth';

interface Student {
  _id: string;
  name: string;
  email: string;
  phone: string;
  status: string;
  createdAt: string;
}

const columns: ColumnDef<Student>[] = [
  { key: 'name', header: 'Student Name' },
  { key: 'email', header: 'Email Address' },
  { key: 'phone', header: 'Phone Number' },
  {
    key: 'status',
    header: 'Status',
    render: (row) => (
      <span
        className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-semibold ${
          row.status === 'active'
            ? 'bg-emerald-400/10 text-emerald-400'
            : 'bg-red-400/10 text-red-400'
        }`}
      >
        {row.status || 'Active'}
      </span>
    ),
  },
];

function StudentTableContent({
  role,
  endpoint,
}: {
  role: Role;
  endpoint: string;
}) {
  const { search, status, queryFilters, setSearch, setStatus } = useTableState();
  const { data: rawData, isLoading, isError, error, refetch } = useStudents({
    ...queryFilters,
    endpoint,
  });

  const data: Student[] = Array.isArray(rawData) ? rawData : rawData?.data || [];

  const deleteMutation = useApiMutation({
    endpoint: '/students',
    method: 'delete',
    invalidateKeys: [queryKeys.students.all],
    successMessage: 'Student removed from roster.',
  });

  const filteredData = data.filter((item) => {
    const matchesSearch =
      item.name?.toLowerCase().includes(search.toLowerCase()) ||
      item.email?.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = status ? item.status === status : true;
    return matchesSearch && matchesStatus;
  });

  const actions: ActionDefinition<Student>[] = [
    {
      type: 'view',
      label: 'Profile',
      onClick: (row) => {
        console.log('View student profile', row._id);
      },
    },
    ...(role !== 'coach'
      ? ([
          {
            type: 'edit' as const,
            onClick: (row: Student) => {
              console.log('Edit student', row._id);
            },
            permission: 'students:write',
          },
          {
            type: 'delete' as const,
            onClick: (row: Student) => deleteMutation.mutate(row._id as any),
            permission: 'students:write',
          },
        ] satisfies ActionDefinition<Student>[])
      : []),
  ];

  if (isError) {
    return (
      <div className="bg-white/[0.04] rounded-3xl border border-white/10 p-20 flex flex-col items-center">
        <p className="text-slate-400 font-bold">{error?.message || 'Failed to load students.'}</p>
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
        searchPlaceholder="Search students by name or email..."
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
        emptyMessage="No students found."
        renderActions={(row) => <TableActions row={row} actions={actions} />}
      />
    </>
  );
}

export default function StudentTable({
  role = 'academy_admin',
  endpoint = '/students',
}: {
  role?: Role;
  endpoint?: string;
}) {
  return (
    <RoleShell role={role} title="Student Roster">
      <div className="mb-6">
        <h2 className="text-2xl font-black">
          {role === 'coach' ? 'Assigned Players' : 'Academy Students'}
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          {role === 'coach'
            ? 'Players assigned to your batches.'
            : 'Manage all enrolled students in your academy.'}
        </p>
      </div>
      <TableErrorBoundary>
        <Suspense fallback={<TableSkeleton columns={4} rows={5} />}>
          <StudentTableContent role={role} endpoint={endpoint} />
        </Suspense>
      </TableErrorBoundary>
    </RoleShell>
  );
}
