import React from 'react'
import LandingPage from './pages/LandingPage'
import {Routes, Route} from 'react-router-dom'
import Login from './components/forms/Login'
import AddFirm from './components/forms/AddFirm'
import Register from './components/forms/Register'
import AddProduct from './components/forms/AddProduct'
import Welcome from './components/Welcome'
import AllProducts from './components/AllProducts'
import NotFound from './components/NotFound'
import { ToastContainer } from 'react-toastify'
const App = () => {
  return (
    <div>
    {/* <LandingPage/> */}
    <ToastContainer/>
    <Routes>
      <Route path="/" element={<LandingPage/>}>
        
        <Route path='/home' element = {<Welcome/>} />
        <Route path='/register' element={<Register/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/add-firm' element={<AddFirm/>}/>
        <Route path="/add-product" element={<AddProduct/>}/>
        <Route path='/all-products' element = {<AllProducts/>}/>
        <Route path="/*" element={<NotFound/>} />
      </Route>
    </Routes>
    </div>
  )
}

export default App
