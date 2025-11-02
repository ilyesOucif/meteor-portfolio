import React from 'react'
import { useState } from 'react'
import { Sun } from 'lucide-react'
import { Moon } from 'lucide-react'
import { useEffect } from 'react'
import { cn } from '../lib/utils'

const ThemeToggle = () => {

const [dark,setdark]=useState(()=>{
    
let theme=localStorage.getItem("theme");
if(theme){

    if(theme=="dark")
        return true ;
    else
    return false;
}else{
    return false;
}});

useEffect(() => {
  document.documentElement.classList.toggle('dark', dark);
}, [dark]);

function ToggleTheme(){
    if(dark){
        setdark(false);
        localStorage.setItem("theme","light");
    }else{
        setdark(true);
        localStorage.setItem("theme","dark");
    }
}

  return (

    <button className={cn('fixed top-12 right-12 cursor-pointer',
                       'z-10 px-2 py-2'
    )}
     onClick={ToggleTheme}>{dark ? <Moon className='text-blue-900'/> :<Sun className='text-yellow-400'/>}</button>
  )
}

export default ThemeToggle  