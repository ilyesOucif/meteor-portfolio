import React from 'react'
import { ArrowDown, Briefcase, Code, User } from 'lucide-react'

const About = () => {
  return (
 <section id='About' className='py-20 px-4 relative h-screen  flex justify-center items-center'>
    <div className='container text-center'>
        <h2 className='text-3xl md:text-5xl text-primary mb-12'>About Me</h2>
<div className='grid grid-cols-1 items-center md:grid-cols-2 justify-center gap-8  w-full md:w-[70%] mx-auto'>
    <div className='space-y-4'>
        <h3 className='font-bold  '>passionate Web developer & Tech c-Creator</h3>
<p className='text-xs'>
    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Commodi odit, veritatis officiis consequuntur vel repudiandae?
</p>
<p className='text-xs'>
    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Commodi odit, veritatis officiis consequuntur vel repudiandae?
</p>
<div className='flex flex-col sm:flex-row justify-around items-center'>
  <a href="#Contact">  <button className='cosmic-button cursor-pointer text-xs mb-2'>GEt in touch</button> </a>
    <button className='hover:bg-primary/10 font-semibold text-primary  transition-all hover:scale-[105%] border-primary py-2 px-4 border-2 rounded-full cursor-pointer text-xs'><a href="#Contact"></a>Download CV</button>
</div>
    </div>
    <div className='space-y-4 grid grid-cols-1 '>
     <div className='flex backdrop-blur-xs rounded-lg bg-primary/20 px-2 py-2 justify-between items-center'>
       <Code size={34} />
       <div>
        <h3 className='font-semibold'>Web developer</h3>
        <p className='text-[.7rem]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi, perspiciatis!</p>
        </div> 
        </div>   
     <div className='flex backdrop-blur-xs rounded-lg bg-primary/20 px-2 py-2 justify-between items-center'>
       <User size={34} />
       <div>
        <h3 className='font-semibold'>Web developer</h3>
        <p className='text-[.7rem]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi, perspiciatis!</p>
        </div> 
        </div>   
     <div className='flex backdrop-blur-xs rounded-lg bg-primary/20 px-2 py-2 justify-between items-center'>
       <Briefcase size={34} />
       <div>
        <h3 className='font-semibold'>Web developer</h3>
        <p className='text-[.7rem]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi, perspiciatis!</p>
        </div> 
        </div>   
    </div>



</div>



        <a href="#Skills">
<div className=' animate-bounce absolute bottom-4  left-[50%] translate-x-[-50%] '>
<p className='text-[.8rem]'>scroll</p>
<ArrowDown size={15} className='mx-auto '/>
</div>
</a>
    </div>
 </section>
  )
}

export default About