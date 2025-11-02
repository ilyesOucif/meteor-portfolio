import React, { useState } from 'react'
import { cn } from '../lib/utils';

const SkillsA=[
    {name:"html/css",level:95,category:"frontend"},
    {name:"Javascript",level:95,category:"frontend"},
    {name:"React",level:95,category:"frontend"},
    {name:"Typecript",level:95,category:"frontend"},
    {name:"Tailwind css",level:95,category:"frontend"},
    {name:"next.js",level:95,category:"frontend"},


    {name:"node.js",level:85 ,category:"backend"},
    {name:"mongo.db",level:85 ,category:"backend"},
    {name:"express.js",level:85 ,category:"backend"},
    {name:"graphQL",level:85 ,category:"backend"},
    {name:"postgreSQL",level:85 ,category:"backend"},
    
    {name:"git/github",level:90 ,category:"tools"},
    {name:"figma",level:90 ,category:"tools"},
    {name:"Docker",level:90 ,category:"tools"},
    {name:"vs code",level:90 ,category:"tools"},
    
]

const categories =['all','frontend','backend','tools'];


const Skills = () => {

const [shosenCat,setshosenCat]=useState('all');
const filterS = SkillsA.filter((skill) => {
  return shosenCat === "all" ? true : skill.category === shosenCat;
});



  return (
    <section id='Skills' className='py-24 px-4 relative min-h-screen flex justify-center '>
<div className="container max-w-5xl ">
    <h2 className='text-2xl md:text-4xl capitalized font-semibold mb-6'>
        my <span className='text-primary '>Skills</span>
    </h2>

    <div className='block mx-auto mb-4 '>

{categories.map((item,key)=>(
    <button key={key} className={cn(item===shosenCat ? "bg-primary":"",

               "px-4 py-1 rounded-full mr-2 mb-4  cursor-pointer duration-75 capitalize transition-colors")}
                onClick={()=>setshosenCat(item)}>{item}</button>
 ))}
    </div>

    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4  sm:max-w-[300px] lg:max-w-[450px] mx-auto'>
        {filterS.map((item,key)=>(
<div key={key} className='bg-primary/20 rounded-lg px-2 py-2 relative '>
<h3 className='text-sm'>{item.name}</h3>
<progress className='max-w-full  max-h-[.4rem] rounded-[.2rem] ' color='blue' max={100} value={item.level}/>
<span className='absolute right-1 text-[.65rem] bottom-[1%] text-primary'> {item.level}%</span>
</div>
        ))}
    </div>


</div>
    </section>
  )
}

export default Skills