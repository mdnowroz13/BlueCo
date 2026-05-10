import RoleDashboard from '../../../components/RoleDashboard';
import { PERMISSIONS } from '../../../lib/permissions.registry';

export default function Page() {
  return <RoleDashboard role="employee" title="Employee Profile" section="Self service" requiredPermission={PERMISSIONS.PROFILE.READ} />;
}
