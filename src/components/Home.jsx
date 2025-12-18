import React from 'react'

const Home = () => {
  return (
    <div className='relative min-h-screen'>
      <img
        src="/img/home.jpg"
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover opacity-100 -z-10"
      />

      <div className='text-white flex flex-col justify-center items-center min-h-screen px-4'>
        <div>
          <h1 className='text-7xl font-semibold'>Des Fleurs Qui Racontent des Histoires
          </h1>
        </div>
      </div>
    </div>
  )
}

export default Home
