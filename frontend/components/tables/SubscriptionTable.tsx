'use client';

import { Suspense } from 'react';
import { useSubscriptions } from '../../hooks/queries/useSubscriptions';
import { useTableState } from '../../hooks/useTableState';
import RoleShell from '../RoleShell';
import DataTable, { ColumnDef } from '../DataTable';
import TableSkeleton from '../TableSkeleton';
import { TableErrorBoundary } from '../TableErrorBoundary';
import TableFilters from '../TableFilters';
import { TableActions, type ActionDefinition } from '../TableActions';

interface Subscription {
  _id: string;
  academyId?: { _id: string; name: string; slug?: string; status?: string };
  plan: string;
  status: string;
  monthlyAmount?: number;
  startDate?: string;
  endDate?: string;
  createdAt: string;
}

const planColors: Record<string, string> = {
  trial: 'bg-amber-400/10 text-amber-400',
  basic: 'bg-blue-400/10 text-blue-400',
  pro: 'bg-violet-400/10 text-violet-400',
  enterprise: 'bg-cyan-400/10 text-cyan-400',
};

const statusColors: Record<string, string> = {
  active: 'bg-emerald-400/10 text-emerald-400',
  trial: 'bg-amber-400/10 text-amber-400',
  expired: 'bg-red-400/10 text-red-400',
  cancelled: 'bg-slate-400/10 text-slate-400',
};

const columns: ColumnDef<Subscription>[] = [
  {
    key: 'academyId',
    header: 'Academy',
    render: (row) => row.academyId?.name || 'Unlinked',
  },
  {
    key: 'plan',
    header: 'Plan',
    render: (row) => (
      <span className={`inline-flex items-center rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-wider ${planColors[row.plan] || 'bg-white/10 text-slate-300'}`}>
        {row.plan}
      </span>
    ),
  },
  {
    key: 'status',
    header: 'Status',
    render: (row) => (
      <span className={`inline-flex items-center rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-wider ${statusColors[row.status] || 'bg-white/10 text-slate-300'}`}>
        {row.status}
      </span>
    ),
  },
  {
    key: 'monthlyAmount',
    header: 'Monthly Fee',
    render: (row) => (
      <span className="font-bold text-white">
        {row.monthlyAmount ? `₹${row.monthlyAmount.toLocaleString()}` : 'Free'}
      </span>
    ),
  },
  {
    key: 'createdAt',
    header: 'Started',
    render: (row) => new Date(row.createdAt).toLocaleDateString(),
  },
];

function SubscriptionTableContent() {
  const { search, status, queryFilters, setSearch, setStatus } = useTableState();
  const { data: rawData, isLoading, isError, error, refetch } = useSubscriptions();

  const data: Subscription[] = Array.isArray(rawData) ? rawData : rawData?.data || [];

  const filteredData = data.filter((item) => {
    const matchesSearch = [item.academyId?.name, item.plan, item.status]
      .join(' ')
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesStatus = status ? item.status === status : true;
    return matchesSearch && matchesStatus;
  });

  const actions: ActionDefinition<Subscription>[] = [
    {
      type: 'view',
      label: 'Details',
      onClick: (row) => console.log('View subscription', row._id),
    },
    {
      type: 'edit',
      label: 'Upgrade',
      onClick: (row) => console.log('Upgrade subscription', row._id),
      permission: 'subscriptions:write',
      hidden: (row) => row.plan === 'enterprise',
    },
  ];

  if (isError) {
    return (
      <div className="bg-white/[0.04] rounded-3xl border border-white/10 p-20 flex flex-col items-center">
        <p className="text-slate-400 font-bold">{error?.message || 'Failed to load subscriptions.'}</p>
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
        searchPlaceholder="Search by academy, plan, or status..."
        status={status}
        onStatusChange={setStatus}
        statusOptions={[
          { label: 'Active', value: 'active' },
          { label: 'Trial', value: 'trial' },
          { label: 'Expired', value: 'expired' },
          { label: 'Cancelled', value: 'cancelled' },
        ]}
      />
      <DataTable
        columns={columns}
        rows={filteredData}
        loading={isLoading}
        emptyMessage="No subscriptions found."
        renderActions={(row) => <TableActions row={row} actions={actions} />}
      />
    </>
  );
}

export default function SubscriptionTable() {
  return (
    <RoleShell role="super_admin" title="Subscription Operations">
      <div className="mb-6">
        <h2 className="text-2xl font-black">Subscription Management</h2>
        <p className="text-sm text-slate-400 mt-1">
          Track billing plans, trial periods, and revenue streams across all tenants.
        </p>
      </div>
      <TableErrorBoundary>
        <Suspense fallback={<TableSkeleton columns={5} rows={5} />}>
          <SubscriptionTableContent />
        </Suspense>
      </TableErrorBoundary>
    </RoleShell>
  );
}
