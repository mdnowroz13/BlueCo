import RoleDashboard from '../../../components/RoleDashboard';
import { PERMISSIONS } from '../../../lib/permissions.registry';

export default function Page() {
  return <RoleDashboard role="coach" title="Coach Reports" section="Assigned players only" requiredPermission={PERMISSIONS.REPORTS.READ} />;
}
