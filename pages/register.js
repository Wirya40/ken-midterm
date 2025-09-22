import LayoutApp from '@/components/LayoutApp';
import RegisterForm from '@/components/RegisterForm';
import { Row, Col } from 'antd';


export default function RegisterPage() {
return (
<LayoutApp>
<Row gutter={16}>
<Col xs={24} md={12}>
<RegisterForm />
</Col>
<Col xs={24} md={12}>
{/* Right column shows preview is built into the RegisterForm component */}
<div style={{ padding: 8 }}>
{/* Empty placeholder: preview appears after submission within the form */}
</div>
</Col>
</Row>
</LayoutApp>
);
}