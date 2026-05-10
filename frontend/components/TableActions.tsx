'use client';

import { Edit, Eye, Trash2, ShieldOff, UserPlus, Download } from 'lucide-react';
import React from 'react';

export type ActionType = 'view' | 'edit' | 'delete' | 'suspend' | 'assign' | 'export' | 'custom';

export interface ActionDefinition<T> {
  type: ActionType;
  label?: string;
  icon?: React.ReactNode;
  onClick: (row: T) => void;
  permission?: string;
  hidden?: (row: T) => boolean;
  disabled?: (row: T) => boolean;
  color?: 'primary' | 'danger' | 'warning' | 'success' | 'default';
}

const defaultIcons = {
  view: <Eye size={16} />,
  edit: <Edit size={16} />,
  delete: <Trash2 size={16} />,
  suspend: <ShieldOff size={16} />,
  assign: <UserPlus size={16} />,
  export: <Download size={16} />,
  custom: null,
};

const defaultColors = {
  view: 'text-slate-600 bg-slate-50 hover:bg-slate-100',
  edit: 'text-blue-600 bg-blue-50 hover:bg-blue-100',
  delete: 'text-red-600 bg-red-50 hover:bg-red-100',
  suspend: 'text-amber-600 bg-amber-50 hover:bg-amber-100',
  assign: 'text-emerald-600 bg-emerald-50 hover:bg-emerald-100',
  export: 'text-slate-600 bg-slate-50 hover:bg-slate-100',
  custom: 'text-slate-600 bg-slate-50 hover:bg-slate-100',
};

interface TableActionsProps<T> {
  row: T;
  actions: ActionDefinition<T>[];
  userPermissions?: string[];
}

export function TableActions<T>({ row, actions, userPermissions }: TableActionsProps<T>) {
  return (
    <div className="flex items-center justify-end gap-2">
      {actions.map((action, index) => {
        // Check dynamic hidden state
        if (action.hidden && action.hidden(row)) return null;

        // Check permissions (stub: assume they have permission if not strict checking here, or passed down)
        // If userPermissions is provided and action requires a permission, check it
        if (action.permission && userPermissions && !userPermissions.includes(action.permission)) {
          return null;
        }

        const Icon = action.icon || defaultIcons[action.type];
        const colorClass = defaultColors[action.type];
        const isDisabled = action.disabled ? action.disabled(row) : false;

        return (
          <button
            key={index}
            type="button"
            title={action.label || action.type}
            onClick={() => action.onClick(row)}
            disabled={isDisabled}
            className={`flex items-center justify-center p-2 rounded-xl transition ${colorClass} ${
              isDisabled ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {Icon}
            {action.label && <span className="ml-2 text-xs font-bold">{action.label}</span>}
          </button>
        );
      })}
    </div>
  );
}
