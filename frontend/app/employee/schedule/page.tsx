import RoleDashboard from '../../../components/RoleDashboard';
import { PERMISSIONS } from '../../../lib/permissions.registry';

export default function Page() {
  return <RoleDashboard role="employee" title="Work Schedule" section="Assigned shifts" requiredPermission={PERMISSIONS.SCHEDULE.READ} />;
}
