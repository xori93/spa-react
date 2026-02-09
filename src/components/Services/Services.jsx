import React from 'react'

function Services() {
  return (
    <div className='flex flex-col gap-8'>
      <h2 className='text-center text-4xl text-teal-500 mt-30'>Our Services</h2>
      <div className=' flex flex-col gap-6 '>
      <button className='shadow-lg text-2xl p-8 w-[85%] m-auto bg-white rounded-xl text-center transition-transform duration-300 cursor-pointer hover:-translate-y-2'>Massage Therapy</button>
      <button className='shadow-lg text-2xl p-8 w-[85%] m-auto bg-white rounded-xl text-center transition-transform duration-300 cursor-pointer hover:-translate-y-2'>Facials</button>
      <button className='shadow-lg text-2xl p-8 w-[85%] m-auto bg-white rounded-xl text-center transition-transform duration-300 cursor-pointer hover:-translate-y-2'>Body Treatments</button>
      </div>
    </div>
  )
}

export default Services