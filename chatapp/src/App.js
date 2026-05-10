// import logo from './logo.svg';
import './App.css';
// import Nav1 from './Nav/Nav2';
import 'bootstrap/dist/css/bootstrap.min.css';
import Messanger from './Component/Messanger';
import { GoogleOAuthProvider } from '@react-oauth/google';
import AccountProvider from './context/Accountcontext';
// import { BrowserRouter, Route, Routes } from 'react-router-dom';
// import Profile1 from './Profile/Profile1'
// import Settings from './settings/Settings';
// import Nav1 from './Nav/Nav2';

function App() {
  const clientId='764113174140-8j4t9bnqls7bn9sbntr8v17iiujr3d6u.apps.googleusercontent.com'
  return (
  
    <GoogleOAuthProvider clientId={clientId}>
      <AccountProvider>
      <Messanger/>
      </AccountProvider>
       {/* <Nav1/> */}
     {/* <BrowserRouter  basename="/">
     <Routes>
      <Route path='/Profile' element={<Profile1/>}/>
      <Route path='/settings' element={<Settings/>}/>
     </Routes>
     </BrowserRouter> */}
    </GoogleOAuthProvider>
     

    

  
  );
}

export default App;
