import React from 'react'

function LandingSection() {
  // https://images.unsplash.com/photo-1540555700478-4be289fbecef
  return (
    <div className="relative h-screen flex items-center justify-center text-center text-white">
      <img
        src="https://images.unsplash.com/photo-1556228578-8c89e6adf883"
        alt="Spa image"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 px-5">
        <h1 className="text-4xl font-bold animate-fadeUp">Relax & Rejuvenate</h1>
        <p className="mt-4 animate-fadeUp">Luxury spa experience</p>
        <button className="bg-teal-300 text-white cursor-pointer font-600 rounded-30 py-[12px] px-[30px]">Book Appointment</button>
      </div>
    </div>

  )
}

export default LandingSection