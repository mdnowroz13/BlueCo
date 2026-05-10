'use client';

export default function TableSkeleton({ columns = 5, rows = 5 }: { columns?: number; rows?: number }) {
  return (
    <div className="w-full bg-white rounded-[28px] border border-slate-100 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-[#f8fafc] text-xs font-black uppercase tracking-wider text-slate-400">
            <tr>
              {Array.from({ length: columns }).map((_, i) => (
                <th key={i} className="px-6 py-4">
                  <div className="h-4 bg-slate-200 rounded animate-pulse w-24"></div>
                </th>
              ))}
              <th className="px-6 py-4 text-right">
                <div className="h-4 bg-slate-200 rounded animate-pulse w-16 ml-auto"></div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {Array.from({ length: rows }).map((_, rowIndex) => (
              <tr key={rowIndex} className="transition-colors hover:bg-slate-50/50">
                {Array.from({ length: columns }).map((_, colIndex) => (
                  <td key={colIndex} className="px-6 py-4">
                    <div className={`h-4 bg-slate-100 rounded animate-pulse ${colIndex === 0 ? 'w-10' : 'w-32'}`}></div>
                  </td>
                ))}
                <td className="px-6 py-4 text-right">
                  <div className="h-8 w-16 bg-slate-100 rounded-lg animate-pulse ml-auto"></div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between border-t border-slate-100 bg-[#f8fafc] px-6 py-4">
        <div className="h-4 bg-slate-200 rounded animate-pulse w-32"></div>
        <div className="flex gap-2">
          <div className="h-8 w-8 bg-slate-200 rounded animate-pulse"></div>
          <div className="h-8 w-8 bg-slate-200 rounded animate-pulse"></div>
          <div className="h-8 w-8 bg-slate-200 rounded animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}
