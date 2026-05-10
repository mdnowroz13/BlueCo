'use client';

import { Suspense } from 'react';
import { useEmployees } from '../../hooks/queries/useEmployees';
import { useApiMutation } from '../../hooks/useApiMutation';
import { useTableState } from '../../hooks/useTableState';
import { queryKeys } from '../../lib/queryKeys';
import RoleShell from '../RoleShell';
import DataTable, { ColumnDef } from '../DataTable';
import TableSkeleton from '../TableSkeleton';
import { TableErrorBoundary } from '../TableErrorBoundary';
import TableFilters from '../TableFilters';
import { TableActions, type ActionDefinition } from '../TableActions';

interface Employee {
  _id: string;
  name: string;
  email: string;
  employeeType: string;
  phone: string;
  isActive: boolean;
  createdAt: string;
}

const columns: ColumnDef<Employee>[] = [
  { key: 'name', header: 'Employee Name' },
  { key: 'email', header: 'Email Address' },
  {
    key: 'employeeType',
    header: 'Role',
    render: (row) => (
      <span className="uppercase tracking-widest text-[10px] font-bold text-violet-300 bg-violet-300/10 px-2 py-1 rounded-full">
        {row.employeeType || 'Staff'}
      </span>
    ),
  },
  { key: 'phone', header: 'Phone' },
  {
    key: 'isActive',
    header: 'Status',
    render: (row) => (
      <span
        className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-semibold ${
          row.isActive !== false
            ? 'bg-emerald-400/10 text-emerald-400'
            : 'bg-red-400/10 text-red-400'
        }`}
      >
        {row.isActive !== false ? 'Active' : 'Inactive'}
      </span>
    ),
  },
];

function EmployeeTableContent() {
  const { search, status, queryFilters, setSearch, setStatus } = useTableState();
  const { data: rawData, isLoading, isError, error, refetch } = useEmployees(queryFilters);

  const data: Employee[] = Array.isArray(rawData) ? rawData : rawData?.data || [];

  const deleteMutation = useApiMutation({
    endpoint: '/academy/employees',
    method: 'delete',
    invalidateKeys: [queryKeys.employees.all],
    successMessage: 'Employee removed from roster.',
  });

  const filteredData = data.filter((item) => {
    const matchesSearch =
      item.name?.toLowerCase().includes(search.toLowerCase()) ||
      item.email?.toLowerCase().includes(search.toLowerCase()) ||
      item.employeeType?.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = status
      ? status === 'active'
        ? item.isActive !== false
        : item.isActive === false
      : true;
    return matchesSearch && matchesStatus;
  });

  const actions: ActionDefinition<Employee>[] = [
    {
      type: 'view',
      label: 'Profile',
      onClick: (row) => console.log('View employee', row._id),
    },
    {
      type: 'edit',
      onClick: (row) => console.log('Edit employee', row._id),
      permission: 'employees:write',
    },
    {
      type: 'delete',
      onClick: (row) => deleteMutation.mutate(row._id as any),
      permission: 'employees:write',
    },
  ];

  if (isError) {
    return (
      <div className="bg-white/[0.04] rounded-3xl border border-white/10 p-20 flex flex-col items-center">
        <p className="text-slate-400 font-bold">{error?.message || 'Failed to load employees.'}</p>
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
        searchPlaceholder="Search employees by name, email, or role..."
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
        emptyMessage="No employees found."
        renderActions={(row) => <TableActions row={row} actions={actions} />}
      />
    </>
  );
}

export default function EmployeeTable() {
  return (
    <RoleShell role="academy_admin" title="Employee Management">
      <div className="mb-6">
        <h2 className="text-2xl font-black">Employee Roster</h2>
        <p className="text-sm text-slate-400 mt-1">
          Manage all non-coaching staff members in your academy.
        </p>
      </div>
      <TableErrorBoundary>
        <Suspense fallback={<TableSkeleton columns={5} rows={5} />}>
          <EmployeeTableContent />
        </Suspense>
      </TableErrorBoundary>
    </RoleShell>
  );
}
