import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import './login-register.css';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { login } from '../../JS/features/authSlice';
import { useNavigate } from 'react-router-dom';
const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [ usertoConnect, setUserToConnect ] = useState({
    email:"",
    password:""
  });
  const [showPassword, setShowPassword] = useState(false);
  // console.log( usertoConnect );
  const handleChange = ( e ) => {
    setUserToConnect( { ...usertoConnect, [ e.target.name ]: e.target.value } );
  };
  const handleLogin  = (e) => {
    e.preventDefault();
    dispatch( login(
       { 
        email: usertoConnect.email,  
      password: usertoConnect.password,
      navigate
     } ) );
  };
  return (
    <div className="auth-container">
      <div className="auth-card">
     

        <Form className="formulaire" onSubmit={handleLogin}>
          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Control
              type="email"
              placeholder="   Enter email"
              name="email"
              value={usertoConnect.email}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formBasicPassword">
            <div className="password-field">
              <Form.Control
                type={showPassword ? 'text' : 'password'}
                placeholder="   Password"
                name="password"
                value={usertoConnect.password}
                onChange={handleChange}
                required
              />
              <button type="button" className="show-pass" onClick={() => setShowPassword(s => !s)}>{showPassword ? 'Hide' : 'Show'}</button>
            </div>
          </Form.Group>

          <Button variant="primary" type="submit">
            Connect
          </Button>
        </Form>
      </div>
    </div>
  )
}

export default Login