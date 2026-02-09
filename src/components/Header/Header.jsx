import React from 'react'

function Header({ toggleDarkMode }) {
  return (
    <div className='flex gap-50 text-5xl p-6 bg-white dark:bg-gray-800 text-gray-800 dark:text-white'>
      <h1 className='font-bold'>Serenity Spa</h1>
      <div className='flex justify-center gap-8 text-3xl text-teal-500'>
        <button className='py-[6px] px-[14px] mr-[15px] items-center shadow-lg bg-teal-500 rounded-4xl border-none font-500 cursor-pointer'
                onClick={toggleDarkMode}
        >🌙</button>
      <button>Service</button>
      <button>About</button>
      <button>Book</button>
      </div>
    </div>
  )
}

export default Header