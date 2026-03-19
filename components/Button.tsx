import React from 'react'

const Button = () => {
  return (
    <a
      href="/contact-us"
      className='inline-flex w-fit items-center justify-center rounded-full bg-primary pl-6 pr-4 py-3.5 text-background transition hover:bg-primary/90 sm:pl-7 sm:pr-4.5 sm:py-4 lg:pl-8 lg:pr-5 lg:py-4.5 gap-3 sm:gap-4'
    >
      <div className='font-roboto text-base sm:text-lg lg:text-xl leading-none'> 
        Book Your Service
      </div>
      <img src="Icons/arrow-up-right.svg" 
      className='h-10 w-10 sm:h-11 sm:w-11 lg:h-12 lg:w-12'/>
    </a>
  )
}

export default Button
