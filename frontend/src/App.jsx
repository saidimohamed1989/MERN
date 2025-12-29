

import { Route, Routes, useLocation } from 'react-router-dom';
import './App.css';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import AdminDashboard from './pages/dashboard/AdminDashboard';
import ManageUsers from './pages/dashboard/ManageUsers';
import Settings from './pages/dashboard/Settings';
import Unauthorized from './pages/Unauthorized';
import NavBare from './components/NavBare';
import Footer from './components/footer';
import PrivateRoute from './routes/PrivateRoute';

import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { current } from './JS/features/authSlice';


function App() {
const dispatch = useDispatch();
useEffect(() => {
  dispatch(current());
}, [dispatch]);
    const location = useLocation();
    const hideLayoutFor = ['/', '/login'];
    const hideLayout = hideLayoutFor.includes(location.pathname);

    return (
      <>
      {!hideLayout && <NavBare />}
      <div className={hideLayout ? '' : 'page-content'}>
     <Routes>

      <Route path='/' element={<Login />} />
      <Route path='/login' element={<Login />} />

      <Route element={<PrivateRoute />}>
        <Route path='/admin/dashboard' element={<AdminDashboard />} >
          <Route index element={<ManageUsers />} />
          <Route path='settings' element={<Settings />} />
          <Route path='register' element={<Register />} />
        </Route>
      </Route>


      <Route path='/unauthorized' element={<Unauthorized />} />
      </Routes>
      </div>
      {!hideLayout && <Footer />}
      </>
  )
}

export default App
