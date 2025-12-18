import React from 'react'

const FlowerCategoriesCard = ({image, link, flowertype}) => {
  return (
    <div className='items-center text-center w-50 p-5 rounded-lg cursor-pointer'>
      <div className="w-50 h-50 justify-center items-center">
        <a href={link} className='text-lg'>
          <div className="w-40 h-40 rounded-full overflow-hidden" >
            <img src={image} alt="flower category" className='w-full h-full object-cover transition-transform duration-300 ease-in-out hover:scale-110'/>
          </div>
          {flowertype}
        </a>
      </div>
    </div>
  )
}

export default FlowerCategoriesCard
