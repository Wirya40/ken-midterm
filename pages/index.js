import AppLayout from '../components/LayoutApp.js';
import { Button, Typography, Divider, Row, Col, Card } from 'antd';


export default function Dashboard() {
return (
<AppLayout>
<Typography.Title level={3}>Welcome to the Student Management Dashboard</Typography.Title>
<Typography.Paragraph>Use the sidebar to navigate between pages.</Typography.Paragraph>


<Divider />


<Row gutter={16}>
<Col xs={24} sm={12} md={8}>
<Card>
<Typography.Title level={4}>Quick Actions</Typography.Title>
<Button type="primary" style={{ marginRight: 8 }} href="/register">Register Student</Button>
<Button>View Students</Button>
</Card>
</Col>


<Col xs={24} sm={12} md={16}>
<Card>
<Typography.Title level={4}>Overview</Typography.Title>
<p>This dashboard demonstrates AntD layout, forms, validation, table with pagination, and responsive grid.</p>
</Card>
</Col>


</Row>
</AppLayout>
);
}