import RoleDashboard from '../../../components/RoleDashboard';
import { PERMISSIONS } from '../../../lib/permissions.registry';

export default function Page() {
  return <RoleDashboard role="coach" title="Performance Reports" section="Player development" requiredPermission={PERMISSIONS.PERFORMANCE.WRITE} />;
}
