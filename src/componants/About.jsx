import React from 'react'
import Skill from './Skill';



const abouts =[{
    labe:'project',
    number:10
},
{    labe:'years of experince',
    number:1
}]
const About = () => {
  return (
    <section id='about' className='section'>
        <div className=' container'>
            <div className='reveal-up bg-zinc-800/50 p-7 rounded-2xl md:p-12'>
                <p className=' text-zinc-300 mb-4 md:mb-8 md:text-xl md:max-w-[60ch]'>
                    Welcome Im islam magdy a professional web
                    developer with aknack for crafting visually
                    stunnig and highly fuctional websies.
                    combining creativity and technical expertise.
                    transform your vision intodigital mastwrpiece
                    that excels in both appesrance and performance.

                </p>
                <div className=' flex flex-wrap items-center gap-4 md:gap-7'>
                    {
                        abouts.map(({labe,number},key)=>(
                            <div key={key}>
                                <div className='flex items-center md:mb-2'>
                                    
                                    <span className='text-2xl font-semibold md:text-4xl'>{number}</span>
                                    <span className='text-sky-400 font-semibold md:text-3xl'>+</span>
                                </div>
                                <p className=' text-sm text-zinc-400'>{labe}</p>
                            </div>
                        ))
                    }
                </div>
            </div>
            <Skill/>
        </div>
    </section>
  )
}

export default About