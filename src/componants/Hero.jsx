import React from 'react'
import islam from "./../imgas/New folder/islamii.jpg"
const Hero = () => {
  return (
    <section id='home' className='pt-20'>
        <div className=' container md:grid md:grid-cols-2 items-center md:gap-10'>
            <div>
                <div className='flex items-center gap-3'>
                    <figure className='img-box w-9 h-9 rounded-lg'>
                        <img src={islam} width={40} height={40} alt="islam magdy" className='img-cover'/>
                    </figure>
                    <div className="flex items-center gap-1.5 text-zinc-400 text-sm tracking-wide">
                        <span className='relative w-2 h-2 rounded-full bg-emerald-400'>
                            <span className='absolute inset-0 rounded-full bg-emerald-400 animate-ping '></span>
                        </span>
                        available for work
                    </div>
                </div>
                <h2 className=' headline-1 max-w-[15ch] sm:max-w-[20ch] md:max-w-[15ch] mt-5 mb-8 md:mb-10'>
                    building scalable modern websites for the future
                </h2>
                <div className='flex items-center gap-3'>
                    <button className="btn btn-info">Download CV<i class="fa-solid fa-download"></i></button>
                    <button className="btn btn-ghost"><a href="#about">Scrol Don<i class="fa-solid fa-down-long"></i></a></button>


                </div>
            </div>
            <div className=' hidden md:block'>
                <figure className=' w-full max-w-[480px] ml-auto gredi from-sky-400 via-25%
                 via-sky-400 to-65% rounded-[60px] overflow-hidden'>
                    <img src={islam} width={656} height={800} alt="islam magdy" className='w-full'/>
                </figure>
            </div>
        </div>
    </section>
  )
}

export default Hero