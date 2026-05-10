import RoleDashboard from '../../../components/RoleDashboard';
import { PERMISSIONS } from '../../../lib/permissions.registry';

export default function Page() {
  return <RoleDashboard role="employee" title="Reports Desk" section="Analyst access" requiredPermission={PERMISSIONS.REPORTS.READ} />;
}
