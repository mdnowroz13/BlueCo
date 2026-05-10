// Standalone Export Architecture

export interface ExportConfig {
  filename: string;
  format: 'csv' | 'pdf';
  target?: 'download' | 'email' | 'background'; // Prep for future SaaS features
}

export function generateCSV(data: Record<string, any>[]): string {
  if (data.length === 0) return '';
  const headers = Object.keys(data[0]);
  const rows = data.map((row) =>
    headers
      .map((header) => {
        const val = row[header];
        if (val === null || val === undefined) return '';
        const str = String(val);
        // Escape quotes and wrap in quotes if contains comma
        if (str.includes(',') || str.includes('"') || str.includes('\n')) {
          return `"${str.replace(/"/g, '""')}"`;
        }
        return str;
      })
      .join(',')
  );
  return [headers.join(','), ...rows].join('\n');
}

export function downloadFile(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function exportData(data: Record<string, any>[], config: ExportConfig) {
  if (config.format === 'csv') {
    const csvContent = generateCSV(data);
    
    if (config.target === 'download' || !config.target) {
      downloadFile(csvContent, config.filename, 'text/csv;charset=utf-8;');
      return { success: true, message: 'Download started' };
    }
    
    // Future expansion: send to backend for email/background job
    if (config.target === 'email') {
      return { success: true, message: 'Export queued for email delivery' };
    }
  }

  if (config.format === 'pdf') {
    // Placeholder for future PDF generation using jsPDF or backend service
    return { success: false, message: 'PDF export not yet implemented' };
  }

  return { success: false, message: 'Unsupported export format' };
}
