import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import './NavBare.css'; 
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../JS/features/authSlice';
import Button from 'react-bootstrap/Button';
import { NavbarBrand } from 'react-bootstrap';

const NavBare = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const handleLogout = async () => {
    try {
      await dispatch(logout()).unwrap?.();
    } catch (e) {
      // ignore, still navigate
    }
    try { localStorage.removeItem('user'); } catch {}
    navigate('/login');
  };

  return (
    <Navbar expand="lg" className="navbar-custom">
      <Container fluid>
        <NavbarBrand className="navbar-brand">Admin</NavbarBrand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto nav-center">
            <Nav.Link href="#home">Dashboard</Nav.Link>
           
         
          </Nav>
        </Navbar.Collapse>

        <div className="nav-actions">
          {user && <div className="nav-username">{user.userName || user.userName || user.email || 'User'}</div>}
          <Button variant="outline-light" className="btn-logout" onClick={handleLogout}>Logout</Button>
        </div>

      </Container>
    </Navbar>
  );
};

export default NavBare;
