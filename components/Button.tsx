import React from 'react'

const Button = () => {
  return (
    <button className='flex justify-center items-center
    bg-primary text-background rounded-full
    lg:h-20 lg:w-90 md:h-18 md:w-80 sm:h-15 sm:w-70 h-15 w-60
    sm:gap-10 gap-5
    '>
      <div className='font-roboto 
      lg:text-2xl md:text-xl text-lg'> 
        Book Your Service
      </div>
      <img src="Icons/arrow-up-right.svg" 
      className='
      lg:h-15 md:h-10
      '/>
    </button>
  )
}

export default Button