import React from 'react'
import { Route, Routes, Link } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Product from './pages/Product'
import CategoryProduct from './pages/CategoryProduct'
import Error from './pages/Error'

const App = () => {
  return (
    <>
      <nav className='p-4 h-17.5 bg-red-400 flex justify-between items-center'>
        <p className='text-2xl font-extrabold'>Shopping mart</p>

        <div className="links *:block flex gap-4 *:cursor-pointer">
          <Link to="/">Home</Link>
          <Link to="/about">About us</Link>
          <Link to="/products">Products</Link>
        </div>
      </nav>

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/products'>
          <Route index element={<Product />} />
          <Route path=':cat' element={<CategoryProduct />} />
        </Route>


        {/* Not Found page */}
        <Route path='*' element={<Error />} />
      </Routes>
    </>
  )
}

export default App