import { verifyToken } from '@/utils/auth';

export default async function AdminPage({ req }) {
    const token = req.headers.authorization?.split(' ')[1];
    const user = verifyToken(token);

    if (!user || user.role !== 'OWNER') {
        return <p>Access Denied</p>;
    }

    return <p>Welcome Admin!</p>;
}
