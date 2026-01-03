import React from 'react'
import { useParams, Link } from 'react-router-dom'

const CategoryProduct = () => {
  let params = useParams()
  let url = null;
  if (params.cat == "men") {
    url = "https://images.pexels.com/photos/175697/pexels-photo-175697.jpeg"
  } else if (params.cat == "women") {
    url = "https://images.pexels.com/photos/1644888/pexels-photo-1644888.jpeg"
  } else {
    url = "https://images.pexels.com/photos/1001914/pexels-photo-1001914.jpeg"
  }

  return (
    <div style={{ background: `linear-gradient(#17171781,#17171781), url(${url})`, backgroundSize: "cover" }} className='w-full h-[calc(100%-70px)] flex flex-col justify-center items-center text-7xl'> 
       <p>{params.cat.toUpperCase()} Category Product</p>

      <div className='*:block mt-4 *:text-2xl *:underline'>
        <Link to="../">Go back</Link>
      </div>
    </div>
  )
}

export default CategoryProduct