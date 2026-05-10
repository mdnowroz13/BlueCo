import RoleDashboard from '../../../components/RoleDashboard';
import { PERMISSIONS } from '../../../lib/permissions.registry';

export default function Page() {
  return <RoleDashboard role="employee" title="Payments Desk" section="Accountant access" requiredPermission={PERMISSIONS.PAYMENTS.READ} />;
}
