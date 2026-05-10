import RoleDashboard from '../../../components/RoleDashboard';
import { PERMISSIONS } from '../../../lib/permissions.registry';

export default function Page() {
  return <RoleDashboard role="coach" title="Mark Attendance" section="Operational access" requiredPermission={PERMISSIONS.ATTENDANCE.READ} />;
}
