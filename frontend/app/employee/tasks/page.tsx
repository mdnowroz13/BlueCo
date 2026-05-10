import RoleDashboard from '../../../components/RoleDashboard';
import { PERMISSIONS } from '../../../lib/permissions.registry';

export default function Page() {
  return <RoleDashboard role="employee" title="Assigned Tasks" section="Own work only" requiredPermission={PERMISSIONS.TASKS.READ} />;
}
