import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NavBar from './components/Navbar'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'

import './App.css'


export default function App(){
  return(
    <BrowserRouter>
      <NavBar />
      <div className='container'>
        <Routes>
          <Route path='/' element={<HomePage/>} />
          <Route path='/about' element={<AboutPage/>} />
        </Routes>
      </div>  
    </BrowserRouter>
  )
}