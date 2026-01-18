import { useState } from 'react'
import './App.css'
import { Route, Router, Routes } from 'react-router-dom'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Author from './pages/Author'
import BlogDetails from './pages/BlogDetails'

function App() {

  return (
      <Routes>
        <Route path='/' element={<Home/> } />
        <Route path='/blog/:id' element={<BlogDetails/> } />
        <Route path='/author/:authorId' element={<Author/> } />
        <Route path='*' element={<NotFound/> } />
     </Routes>
  )
}

export default App
