import RoleDashboard from '../../../components/RoleDashboard';
import { PERMISSIONS } from '../../../lib/permissions.registry';

export default function Page() {
  return <RoleDashboard role="employee" title="Admissions Desk" section="Reception access" requiredPermission={PERMISSIONS.ADMISSIONS.READ} />;
}
