import react, {useState} from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';

import Dashboard from './components/Dashboard';


function App(){
  const [token, setToken]= useState(localStorage.getItem('token') || null);


return (
  <Router>
    <Routes>
      <Route path="/login" element={<Login setToken={setToken} />} />
      <Route path='/register' element={<Register setToken={setToken}/>}/>
      <Route path='/dashboard' element={<Dashboard token={token} />} />
    </Routes> 
  </Router>
)
}

export default App;