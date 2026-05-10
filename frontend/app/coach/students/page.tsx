import StudentTable from '../../../components/tables/StudentTable';

export default function Page() {
  return <StudentTable role="coach" endpoint="/coach/students" />;
}
