import React from 'react'
import img1 from '../assets/scroll1.png'
import img2 from '../assets/scroll2.png'
import { ArrowRight, ExternalLink, Github } from 'lucide-react';

const projects = [

  {
    id: 1,
    title: "SaaS Landing Page",
    description: "A beautiful landing page app using React and Tailwind.",
    image:img2,
    tags: ["React", "TailwindCSS", "Supabase"],
    demoUrl: "#",
    githubUrl: "#",
  },


  {
    id: 2,
    title: "Orbit Analytics Dashboard",
    description:
      "Interactive analytics dashboard with data visualization and filtering .",
    image: img1,
    tags: ["TypeScript", "D3.js", "Next.js"],
    demoUrl: "#",
    githubUrl: "#",
  },

  {
    id: 3,
    title: "E-commerce Platform",
    description:
      "Full-featured e-commerce platform with user authentication and payment .",
    image:img2,
    tags: ["React", "Node.js", "Stripe"],
    demoUrl: "#",
    githubUrl: "#",
  },

];



const Projects = () => {
  return (
  <section id='Projects' className=' relative py-24 px-4 min-h-screen flex justify-center '>
    <div className='container '>
      <h2 className='text-3xl md:text-4xl font-semibold mb-4 '>Featured <span className='text-primary'>Projects</span></h2>
      <p className='text-center mb-8 w-[70%] mx-auto text-[.9rem] '>Here are some of my recent projects,Each project was carefully crafted 
        with attention to detail,performance and user experience</p>


<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:max-w-[300px] lg:max-w-[600px] mx-auto'>
{projects.map((item,key)=>(
<div key={key} className='shodow-xs bg-card rounded-lg overflow-hidden cord-hover'>
  <div className='h-24 overflow-hidden'>
  <img className=' hover:scale-[105%]  transition-transform duration-500 cursor-pointer' src={item.image} alt="" />
  </div>
  <div className='w-full p-2'>
    <div className='flex justify-start'>
{item.tags.map((item,key)=>(
<span className='mr-1 text-[.6rem] border border-white/50 rounded-b-xs px-[2px] py-.5' key={key}>{item}</span> 
))}
    </div>

  </div>
  <h3 className='py-2 px-1 text-[.9rem] font-semibold'>{item.title}</h3>
  <p className='text-[.65rem]  text-white/80 px-1 mb-6 '>{item.description}</p>

  <div className=' px-1 pb-3  flex justify-start'>
<a target='blank' className='mr-2 hover:text-primary/80 transition-colors duration-200' href={item.demoUrl}>
  <ExternalLink size={15}/>
</a>
<a target='blank' className='mr-2 hover:text-primary/80 transition-colors duration-200' href={item.githubUrl}>
<Github size={15}/>
</a>
  </div>


</div>
))}
</div>

<div className='mt-4 cosmic-button text-[.9rem] w-fit mx-auto text-center flex justify-center items-center  '>
  <a href='' className='mr-2 ' >Check my github</a>
  <ArrowRight  className='text-center  hover:text-primary/80 transition-colors duration-200  cursor-pointer' size={20}/> 
</div>
    </div>

  </section>
  )
}

export default Projects