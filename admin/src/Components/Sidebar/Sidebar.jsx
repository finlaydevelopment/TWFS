import React from 'react'
import './Sidebar.css'
import { Link } from 'react-router-dom'
import add from '../../assets/plus-solid.svg'
import list from '../../assets/list-solid.svg'

const Sidebar = () => {
  return (
    <div className='sidebar'>
        <Link to={'/admin/addproduct/tiles'} style={{textDecoration: "none"}}>
            <div className="sidebar-item">
                <img src={add} alt="" />
                <p>Add Tiles</p>
            </div>
        </Link>
        <Link to={'/admin/addproduct/laminate'} style={{textDecoration: "none"}}>
            <div className="sidebar-item">
                <img src={add} alt="" />
                <p>Add Laminate</p>
            </div>
        </Link>
        <Link to={'/admin/listproduct'} style={{textDecoration: "none"}}>
            <div className="sidebar-item">
                <img src={list} alt="" />
                <p>All Products</p>
            </div>
        </Link>
    </div>
  )
}

export default Sidebar