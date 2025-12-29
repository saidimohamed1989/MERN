import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import './login-register.css';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { register } from '../../JS/features/authSlice';
const Register = () => {
  const dispatch = useDispatch();
  const [newUser ,setNewUser ] = useState({
    userName:"",
    email:"",
    password:"",
    phone:"",
    roleTitre:"",
    file:null,
  });
  const handleChange = ( e ) => {
    setNewUser( { ...newUser, [ e.target.name ]: e.target.value } );
  };
  const handleRegister = ( e ) => {
    e.preventDefault()
     const data = new FormData();
     data.append("userName", newUser.userName);
     data.append("email", newUser.email);
     data.append("password", newUser.password);
     data.append("phone", newUser.phone);
     data.append("roleTitre", newUser.roleTitre);
     if (newUser.file)
     data.append("profilPic", newUser.file); 
    console.log(data);
    dispatch(register(data));
  };
  
  return (
    <div className="formulaire">
        Register
         <Form onSubmit={handleRegister}>
            {/* ---------------ueser name-------------- */}
              <Form.Group className="mb-3" >
        
        <Form.Control type="text" 
        placeholder="Enter user name"
         name="userName"
          value={newUser.userName}
           onChange={handleChange} />
        <Form.Text className="text-muted">
         
        </Form.Text>
      </Form.Group>
      {/* ----------------email----------- */}
      <Form.Group className="mb-3" >
      
        <Form.Control type="email"
         placeholder="Enter email" 
         name="email"
          value={newUser.email} 
          onChange={handleChange} />
        <Form.Text className="text-muted">
        
        </Form.Text>
      </Form.Group>
{/* ------------------password------------ */}
      <Form.Group className="mb-3" >
   
        <Form.Control type="password" 
        placeholder="Password" 
        name="password" 
        value={newUser.password} 
        onChange={handleChange} />
      </Form.Group>
     
      {/* ----------phone--------------- */}
        <Form.Group className="mb-3" >
    
        <Form.Control type="text"
         placeholder="Enter phone"
         name="phone" 
         value={newUser.phone} 
         onChange={handleChange} />
        <Form.Text className="text-muted">
         
        </Form.Text>
      </Form.Group>
       {/* --------------img------------ */}
        <Form.Group className="mb-3" >
       
        <Form.Control type="file"
         name='profilPic'
         
          onChange={(e) => setNewUser({ ...newUser, file: e.target.files[0] })}/>
        <Form.Text className="text-muted">
         
        </Form.Text>
    
      </Form.Group> 
      {/* ---------role---------- */}

<Form.Group className="mb-3" >
       
      <Form.Select aria-label="Default select example" name='roleTitre' 
      value={newUser.roleTitre} 
      onChange={handleChange}>
      <option>Role</option>
      <option value="ADMIN">ADMIN</option>
      <option value="AGENT">AGENT</option>
      <option value="RUCRUT">RUCRUT</option>
    </Form.Select>
      </Form.Group> 

      {/* -------------button------------  */}
      <Button variant="primary" type="submit">
        Connect
      </Button>
    </Form> 
    </div>
  )
}

export default Register