import { BrowserRouter, Routes, Route} from 'react-router-dom';
import Onboarding from './pages/Onboarding'; 
import MyDay from './pages/MyDay'; 
import Memories from './pages/Memories'; 
import Profile from './pages/Profile'; 
import Settings from './pages/Settings'; 

import './App.css'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Onboarding />} />
          <Route path="/myday" element={<MyDay />} />
          <Route path="/memories" element={<Memories />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
