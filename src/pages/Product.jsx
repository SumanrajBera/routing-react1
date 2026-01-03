import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Product = () => {
    return (
        <>
            <div className='w-full h-[calc(100%-70px)] flex flex-col justify-center items-center bg-[linear-gradient(#17171781,#17171781),url("https://images.pexels.com/photos/2954405/pexels-photo-2954405.jpeg")] bg-cover bg-center font-extrabold'>

                <p className='text-7xl'>Product</p>
                <div className='*:block flex gap-4 mt-4 *:text-2xl *:underline'>
                    <Link to="./men">Men</Link>
                    <Link to="./women">Women</Link>
                    <Link to="./Kid">Kid</Link>
                </div>

                <Outlet />
            </div >
        </>
    )
}

export default Product