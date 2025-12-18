import React from 'react'
import FlowerCategoriesCard from '../layouts/FlowerCategoriesCard'
import Home from './Home'

const Catalogue = () => {

  const img1 = "/img/home.jpg"

  return (
    <div className='className="min-h-screen flex flex-col lg:flex-row justify-between items-center lg:px-32 px-5 pt-24 lg:pt-16 gap-5'>
      <div className='w-full'>
        <h2 className='text-7xl font-semibold pb-5 text-center'>Ce que nous proposons</h2>
        <div className='flex flex-col lg:flex-col justify-center items-center'>
          {/* Flower Categories Cards */} 
          <FlowerCategoriesCard
            image={img1}
            link="#home"
            flowertype="Fleurs annuelles"
          />

          <FlowerCategoriesCard
            image={img1}
            link="#home"
            flowertype="Fleurs vivaces"
          />

          <FlowerCategoriesCard
            image={img1}
            link="#home"
            flowertype="Fleurs bulbeuses"
          />

          <FlowerCategoriesCard
            image={img1}
            link="#home"
            flowertype="Fleurs grimpantes"
          />

          <FlowerCategoriesCard
            image={img1}
            link="#home"
            flowertype="Fleurs médécinales"
          />

          <FlowerCategoriesCard
            image={img1}
            link="#home"
            flowertype="Fleurs tropicales"
          />

          <FlowerCategoriesCard
            image={img1}
            link="#home"
            flowertype="Fleurs sauvages"
          />

          <FlowerCategoriesCard
            image={img1}
            link="#home"
            flowertype="Fleurs aromatiques"
          />
        </div>
      </div>
    </div>
  )
}

export default Catalogue
