import { Route, Routes } from 'react-router-dom';
import './App.css';
import Signup from './components/auth/Signup';
import Navbar from './components/layout/Navbar';
import Login from './components/auth/Login';
import Home from './components/layout/Home';
import Dashboard from './components/layout/Dashboard';
import Addjournal from './components/layout/Addjournal';
import Getjournal from './components/layout/Getjournal';

function App() {
  return (
    <>
    <Navbar/>
    
    {/* <Signup/> */}
    <Routes>
      <Route path='login' element={<Login/>}/>
      <Route path='signup' element={<Signup/>}/>
      <Route path='home'  element={<Home/>} />
      <Route path='dashboard'  element={<Dashboard/>} >
        <Route index element={<Addjournal/>}/>
        <Route path='addjournal' element={<Addjournal/>}/>
        <Route path='getjournal' element={<Getjournal/>}/>
      </Route>
    </Routes>
    </>
  );
}

export default App;
