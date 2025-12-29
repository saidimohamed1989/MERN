import { NavLink } from 'react-router-dom';
import './adminsidebar.css'

const AdminSidebar = () => {
    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <div className="brand">Admin Panel</div>
            </div>
            <ul>
                <li>
                    <NavLink to="register" className={({isActive})=> isActive ? 'active' : undefined}>Add user</NavLink>
                </li>
                <li>
                    <NavLink to="." end className={({isActive})=> isActive ? 'active' : undefined}>Manage users</NavLink>
                </li>
                
            </ul>
        </div>
    )
}

export default AdminSidebar