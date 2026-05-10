import StudentTable from '../../../components/tables/StudentTable';

export default function Page() {
  return <StudentTable role="academy_admin" endpoint="/students" />;
}
