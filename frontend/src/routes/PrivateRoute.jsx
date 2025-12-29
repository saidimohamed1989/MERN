import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';
import Spiner from '../components/Spiner';

const PrivateRoute = ({ redirectPath = '/login' }) => {
    const { user, loading, initializing } = useSelector((state) => state.auth);

    if (initializing || loading) {
        return <Spiner />;
    }

    if (!user) {
        return <Navigate to={redirectPath} replace />;
    }

    if (!user.role || user.role.titre !== "ADMIN") {
        return <Navigate to="/unauthorized" replace />;
    }

    return <Outlet />;
};

export default PrivateRoute;
