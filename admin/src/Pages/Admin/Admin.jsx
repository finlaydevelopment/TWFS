import React from 'react'
import './Admin.css'
import Sidebar from '../../Components/Sidebar/Sidebar'
import { Route, Routes} from 'react-router-dom'
import AddProduct from '../../Components/AddProduct/AddProduct'
import AddProductLam from '../../Components/AddProductLam/AddProductLam'
import ListProduct from '../../Components/ListProduct/ListProduct'

const Admin = () => {
  return (
    <div className="admin">
            <Sidebar />
            <Routes>
                <Route path="/addproduct/tiles" element={<AddProduct/>} />
                <Route path="/addproduct/laminate" element={<AddProductLam/>} />
                <Route path="/listproduct" element={<ListProduct/>} />
              
            </Routes>
        </div>
  )
}

export default Admin