
import { Outlet } from 'react-router-dom'
import AdminSidebar from '../../components/AdminSidebar'
import './admindashboard.css'
const AdminDashboard = () => {
  return (
    <div className='admin'>
      <aside>
        <AdminSidebar />
        </aside>
        <main><Outlet /></main>


    </div>
  )
}

export default AdminDashboard