import React from 'react'

const ValeurCard = ({ icon, title, description }) => {
  return (
    <div className='group flex flex-col items-center text-center gap-2 w-full lg:w-1/3 p-5 shadow-lg hover:shadow-2xl rounded-lg cursor-pointer lg:hover:-translate-y-6 transition duration-300 ease-in-out'>
      <div className='bg-[#d5f2ec] p-3 rounded-full transition-colors duration-300 ease-in-out group-hover:bg-[#ade9dc]'>{icon}</div>
      <h1 className='font-semibold text-2xl'>{title}</h1>
      <p>{description}</p>
    </div>
  )
}

export default ValeurCard
