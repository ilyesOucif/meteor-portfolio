import { Briefcase, Github, Instagram, Linkedin, Map, Phone, PhoneIcon, Send, Twitter } from 'lucide-react'
import React from 'react'
import { useState ,useEffect  } from 'react'
import { useRef } from 'react';
import emailjs from '@emailjs/browser';



const Contact = () => {
    const [sent,setsent]=useState(null);

 const form = useRef(null); 

useEffect(()=>{
    console.log(form.current);

   emailjs.init('E88GhnLBkLKhsIo2u');

},[])

const handleSubmit =(e)=>{

e.preventDefault();


emailjs.sendForm("service_32rsvqb","template_41p4pzx", form.current)

.then(
    (response)=>{
setsent(true);
console.log('SUCCESS!',response.status,response.text);
    }
).catch((error)=>{
setsent(false);
console.log('FAILED...',error);
});

}



  return (
<section id='Contact' className='py-20 px-4 min-h-screen relative'>
    <div className='container flex justify-center'> 
        <div>


<h2 className='capitalize text-3xl md:text-4xl font-semibold mb-3'>get in <span className='text-primary'>touch</span></h2>
<p className='text-sm lg:w-[80%] text-center  mx-auto mb-7 '>
Have a project in mind and want to collborate? Feel free to reach out.I'm always open to discuss new oppertunities.
</p>

<div className='grid grid-cols-1 sm:grid-cols-2 gap-4 lg:max-w-[550px] mx-auto '>

    <div>
        <h3 className='font-semibold mb-6'>Contact Info </h3>

        <div className='mb-8'>

        <div className='flex items-center mb-4 text-white/80  '>
            <div className='mr-2 bg-card rounded-full text-primary/80 p-2'>

            <Briefcase size={15}/>
            </div>
             <div>
            <div className='text-[.65rem] '>Email</div>
            <p className='text-[.6rem]'>hello@gmail.com</p>
             </div>
        </div>
        <div className='flex items-center mb-4 text-white/80  '>
        <div className='mr-2 bg-card rounded-full text-primary/80 p-2'>

            <Phone size={15}/>
        </div>
             <div>
            <div className='text-[.65rem]'>Phone</div>
            <p className='text-[.6rem]'>+213 558 24 02 97 </p>
             </div>
        </div>
        <div className='flex items-center mb-4 text-white/80  '>
      <div className='mr-2 bg-card rounded-full text-primary/80 p-2'>

            <Map size={15}/>
      </div>
             <div>
            <div className='text-[.65rem]'>Location</div>
            <p className='text-[.6em]'>algeria,algiers</p>
             </div>
        </div>

        </div>
        <div className='bg-card rounded-lg border border-primary/60 w-[70%] mx-auto py-1 px-2 '>
            <h3 className='capitalize text-center text-[.65rem] mb-1  '>connet with me </h3>
            <div className='flex items-center justify-around w-[70%] mx-auto '>
<Instagram className='cursor-pointer hover:text-primary/80 transition-colors duration-200 ' size={15} />
<Linkedin className='cursor-pointer hover:text-primary/80 transition-colors duration-200 ' size={15} />
<Github  className='cursor-pointer hover:text-primary/80 transition-colors duration-200 ' size={15} />
<PhoneIcon  className='cursor-pointer hover:text-primary/80 transition-colors duration-200 ' size={15} />
            </div>
        </div>

    </div>
    <div className='bg-card rounded-lg p-4 shadow-xs  '>
        <h3 className='font-semibold  mb-2'>Send a Message</h3>
        <form onSubmit={handleSubmit} ref={form} action="">
<label className='text-center block text-[.7rem] text-white/80 mb-1 ' htmlFor="name">Your Name </label>
<input type="text" id='name' required name="name" className='text-white placeholder:text-sm font-light mb-4 placeholder:text-white/30 py-1 outline-none  border-primary/30 border px-2 bg-black rounded-sm text-[.9rem]  w-full' placeholder='ilyes oucif'/>

    <label className='text-center block text-[.7rem] text-white/80 mb-1 ' htmlFor="email">Your Email </label>
<input type="text" id='email' required name='email' className='text-white placeholder:text-sm font-light mb-4 placeholder:text-white/30 py-1 outline-none  border-primary/30 border px-2 bg-black rounded-sm text-[.9rem]  w-full' placeholder='adress@gmail.com'/>

<label className='text-center block text-[.7rem] text-white/80 mb-1 ' htmlFor="message">Your Message </label>
<textarea type="text" name='message' id='message' required  className='text-white placeholder:text-sm font-light mb-4  placeholder:text-white/30 py-1 outline-none  border-primary/30 border px-2 bg-black rounded-sm text-[.9rem]  w-full' placeholder='i would like to work with you'/>

<button type='submit' className='cosmic-button py-1 text-sm cursor-pointer  w-full flex items-center justify-center '>Send message 
    <Send className='ml-2 ' size={15}/>
</button>

        </form>
    </div>
            
</div>

        </div>
    </div>

    <div className='text-red-600/80 animate-message absolute bottom-8 right-8 text-[.8rem] '>
    <div className='text-green-500/80 '>
        {sent === true &&  "Message sent successfully!"}

    </div>
        {sent === false && "Message failed to send."}
    </div>
    
</section>
)
}
export default Contact