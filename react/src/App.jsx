import React from 'react'
import { BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './Home'
import Navbar from './Navbar'
import Tasks from './Tasks'
import Profile from './Profile'
import Login from './Login'
import Register from './Register'
import ProtectedRoute from './ProtectedRoute'

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path="/Home" element={<Home />} />
        <Route path='/Register' element={<Register/>} />
        <Route path='/Login' element={<Login />}/>
        <Route path='/Tasks' element={<ProtectedRoute><Tasks /></ProtectedRoute>}/>
        <Route path='/Profile' element={<Profile />}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App