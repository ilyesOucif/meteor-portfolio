import React, { useEffect, useState } from 'react'
import { cn } from '../lib/utils'
import { Menu, X } from 'lucide-react';

const NavBar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [open,setopen]=useState(false);

useEffect(() => {
    const handleScroll = () => {
        setScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    
    // Cleanup function
    return () => window.removeEventListener('scroll', handleScroll);
}, []); // Still empty array, but at least no memory leak


      
const list=[
    {name:"Home",link:"#Hero"},
    {name:"About",link:"#About"},
    {name:"Skills",link:"#Skills"},
    {name:"Projects",link:"#Projects"},
    {name:"Contact",link:"#Contact"}
]

  return (

    <nav  className={cn(' w-full fixed pt-4 z-30  transition-all duration-300',

                scrolled ? "py-3  w-full fixed shadow-xs":''

    )}>

<div className='container flex items-center justify-between '>

      <a href="#Hero" className='text-primary font-bold'><span className=' text-glow text-foreground '>ILyesocf </span>
      <span className=''>portfolio</span></a>
    
      <div className='hidden md:flex'>
        {list.map((item,key)=>(

        <a className='hover:text-primary mr-3' key={key} href={item.link}>{item.name}</a>
       ) )}
      </div>


  <div className='transition-colors cursor-pointer hover:text-primary md:hidden absolute z-20 top-2 right-8'>
        {open  ? <X onClick={()=>setopen(false)}/> : <Menu onClick={()=>setopen(true)}/>}
    </div>


 {open ? <div className='md:hidden inset-0 transition-all  fixed backdrop-blur-md flex items-center justify-center'>
      <div className='flex flex-col'>
        {list.map((item,key)=>(
            
            <a onClick={()=>setopen(false)} className='hover:text-primary mr-3 py-2 text-2xl' key={key} href={item.link}>{item.name}</a>
        ) )}
      </div>
        </div>
:null }

</div>
      
    </nav>


  )
}

export default NavBar