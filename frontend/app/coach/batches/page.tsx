import RoleDashboard from '../../../components/RoleDashboard';
import { PERMISSIONS } from '../../../lib/permissions.registry';

export default function Page() {
  return <RoleDashboard role="coach" title="Assigned Batches" section="Coach scope only" requiredPermission={PERMISSIONS.BATCHES.READ} />;
}
