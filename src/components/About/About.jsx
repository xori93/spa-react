import React from 'react'

function About() {
  return (
    <div>
      <h2 className='text-4xl text-teal-500 text-center mt-40'>About Us</h2>
      <div className="flex items-center gap-40 mt-20">
      <p className='text-2xl p-12'>Serenity Spa is dedicated to helping you unwind with personalized treatments delivered by licensed professionals.</p>
      <img src="https://images.unsplash.com/photo-1540555700478-4be289fbecef" alt="" className='rounded-xl w-[50%] mr-8'/>
      </div>
    </div>
  )
}

export default About