import type { AttendanceRecord } from './schemas';

export interface AttendanceDisplayModel {
  id: string;
  studentName: string;
  sport: string;
  date: string;
  status: string;
  statusColor: string;
  raw: AttendanceRecord;
}

export function toAttendanceDisplay(record: AttendanceRecord): AttendanceDisplayModel {
  return {
    id: record._id,
    studentName: record.studentName,
    sport: record.sport,
    date: record.date,
    status: record.status,
    statusColor: record.status === 'Present' ? 'emerald' : 'red',
    raw: record,
  };
}
