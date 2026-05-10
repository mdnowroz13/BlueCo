import RoleDashboard from '../../../components/RoleDashboard';
import { PERMISSIONS } from '../../../lib/permissions.registry';

export default function Page() {
  return <RoleDashboard role="employee" title="Support Tickets" section="Support staff access" requiredPermission={PERMISSIONS.TICKETS.READ} />;
}
