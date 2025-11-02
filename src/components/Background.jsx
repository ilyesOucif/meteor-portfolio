import React, { useState , useEffect } from 'react';
import { twMerge } from 'tailwind-merge';

const Background = () => {


const [starsArray,setstarsArray]=useState([]);

let generateSTars =() =>{
  
  const stars = Math.floor((window.innerWidth * window.innerHeight) / 4000);
  let starArray = [];
  
  for (let i = 0; i < stars; i++) {
    starArray.push({
      id: i,
      size: Math.random() * 3 + 1,
      x: Math.random() * 100,
      y: Math.random() * 100,
      opacity: Math.random() * 0.5 + 0.5,
      anmDuration: Math.random() * 4 + 6,
    });
    
  }


  return starArray;
}




  useEffect(()=>{
setstarsArray(generateSTars());

  },[])



  return (
    <div className="fixed inset-0 overflow-hidden z-0">
      {starsArray.map((star) => (
        <div
          key={star.id}
          className={twMerge("star animate-meteor")}
          style={{
            width: `${star.size}px`,
            height: `${star.size}px`,
            left: `${star.x}%`,
            top: `${star.y}%`,
            opacity: star.opacity,
            animationDuration: `${star.anmDuration}s`,
          }}
        ></div>
      ))}
    </div>
  );
};

export default Background;
