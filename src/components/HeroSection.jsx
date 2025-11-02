import { ArrowDown } from 'lucide-react'
import React from 'react'

const HeroSection = () => {
  return (
  <section id='Hero' className='relative flex justify-center items-center px-4 min-h-screen '>
    <div className='container text-center '>

<div>
    <h1 className='text-4xl md:text-5xl font-bold  '>
        <span className=' opacity-0 animate-fade-in'>Hi, I'm </span>
        <span className=' opacity-0 text-primary animate-fade-in-delay-1 transition-all'>ilyes </span>
        <span className='opacity-0 animate-fade-in-delay-2 transition-all'> oucif </span>
    </h1>

    <p className='text-[1rem] md:text-xl text-center mx-auto w-full md:max-w-[80%] animate-fade-in-delay-3 opacity-0 mt-3'>
        Lorem ipsum dolor sit amet consectetur adipisicing elit.
         Neque itaque qui ea, ullam nisi porro perferendis optio sit. Veritatis, repellendus.
    </p>
    <div className='pt-8 opacity-0 animate-fade-in-delay-4'>
        <a href="#Projects" className='cosmic-button'>
                View my work
        </a>
    </div>
</div>

<a href="#About">
<div className=' animate-bounce absolute bottom-4  left-[50%] translate-x-[-50%] '>
<p className='text-sm'>scroll</p>
<ArrowDown size={17} className='mx-auto '/>
</div>
</a>
    </div>
  </section>
  )
}

export default HeroSection