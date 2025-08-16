import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'

function Home() {
  return <h1>Welcome to Paniwale</h1>
}

function User() {
  return <h1>User Panel</h1>
}

function Delivery() {
  return <h1>Delivery Agent Panel</h1>
}

function Admin() {
  return <h1>Admin Panel</h1>
}

export default function App() {
  return (
    <div>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/user">User</Link> |{" "}
        <Link to="/delivery">Delivery</Link> |{" "}
        <Link to="/admin">Admin</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user" element={<User />} />
        <Route path="/delivery" element={<Delivery />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </div>
  )
}
