import { Table, Tag } from 'antd';
import { useContext, useMemo } from 'react';
import { StudentsContext } from './LayoutApp';
import dayjs from 'dayjs';


export default function StudentTable() {
const { students } = useContext(StudentsContext);


const dataSource = useMemo(() => students.map((s, idx) => ({
key: idx,
name: s.fullName,
class: s.className,
extracurricular: s.extracurricular,
birthDate: s.birthDate,
})), [students]);


const columns = [
{ title: 'Full Name', dataIndex: 'name', key: 'name' },
{ title: 'Class', dataIndex: 'class', key: 'class' },
{
title: 'Extracurricular', dataIndex: 'extracurricular', key: 'extra', render: items => (
<div>
{Array.isArray(items) ? items.map((it, i) => <Tag key={i}>{it}</Tag>) : <Tag>{items}</Tag>}
</div>
)
},
{ title: 'Birth Date', dataIndex: 'birthDate', key: 'bd', render: d => d ? dayjs(d).format('DD MMM YYYY') : '-' }
];


return (
<Table
dataSource={dataSource}
columns={columns}
pagination={{ pageSize: 5 }}
bordered
/>
);
}