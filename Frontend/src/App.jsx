import './App.css'
import Signup from './pages/Signup/Signup';
import SignIn from './pages/Signin/SignIn';
import {BrowserRouter,Routes,Route} from "react-router-dom"
import LandingPage from './pages/LandingPage/LandingPage';
function App() {
  return (
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<LandingPage/>}/>
            <Route path="/signup" element={<Signup/>}/>
            <Route path="/signin" element={<SignIn/>}/>
        </Routes>
        </BrowserRouter>
  ) 
}

export default App
