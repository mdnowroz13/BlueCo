import { NextRequest, NextResponse } from 'next/server';

const routeRoles = [
  { prefix: '/super-admin', role: 'super_admin' },
  { prefix: '/academy', role: 'academy_admin' },
  { prefix: '/coach', role: 'coach' },
  { prefix: '/employee', role: 'employee' },
];

const roleHome: Record<string, string> = {
  super_admin: '/super-admin/dashboard',
  academy_admin: '/academy/dashboard',
  coach: '/coach/dashboard',
  employee: '/employee/dashboard',
};

import { PERMISSIONS } from './lib/permissions.registry';

const employeeRoutePermissions: Record<string, string> = {
  '/employee/tasks': PERMISSIONS.TASKS.READ,
  '/employee/profile': PERMISSIONS.PROFILE.READ,
  '/employee/schedule': PERMISSIONS.SCHEDULE.READ,
  '/employee/payments': PERMISSIONS.PAYMENTS.READ,
  '/employee/tickets': PERMISSIONS.TICKETS.READ,
  '/employee/admissions': PERMISSIONS.ADMISSIONS.READ,
  '/employee/reports': PERMISSIONS.REPORTS.READ,
};

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const match = routeRoles.find((item) => path.startsWith(item.prefix));
  if (!match) return NextResponse.next();

  const role = request.cookies.get('pg_role')?.value;
  const token = request.cookies.get('pg_token')?.value;
  if (!role || !token) return NextResponse.redirect(new URL('/login', request.url));
  if (role !== match.role) {
    return NextResponse.redirect(new URL(roleHome[role] || '/login', request.url));
  }

  if (role === 'employee') {
    const required = Object.entries(employeeRoutePermissions).find(([prefix]) => path.startsWith(prefix))?.[1];
    const permissions = decodeURIComponent(request.cookies.get('pg_permissions')?.value || '').split(',').filter(Boolean);
    if (required && !permissions.includes('*') && !permissions.includes(required)) {
      return NextResponse.redirect(new URL('/employee/dashboard', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/super-admin/:path*', '/academy/:path*', '/coach/:path*', '/employee/:path*'],
};
