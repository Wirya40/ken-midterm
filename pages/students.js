import LayoutApp from '@/components/LayoutApp';
import StudentTable from '@/components/StudentTable';
import { Typography } from 'antd';


export default function StudentsPage() {
return (
<LayoutApp>
<Typography.Title level={3}>Student List</Typography.Title>
<StudentTable />
</LayoutApp>
);
}