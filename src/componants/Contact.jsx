import React from 'react'


const socialinks=[ 
  {
    href:"https://github.com/islam-magdy-sdayk?tab=repositories",
    icon:<i class="fa-brands fa-github"></i>,
    alt:'GitHub'
  },  {
    href:"https://vercel.com/islam-magdy-sedik-s-projects",
    icon:<i class="fa-solid fa-caret-up"></i>,
    alt:'vercel'
  }, {
    href:"https://islamsadik13121989@gmail.com",
    icon:<i class="fa-solid fa-envelope-open"></i>,
    alt:'gmail'
  }
]

const Contact = () => {
  return (
    <section id='contact' className='section'>
      <div className=' container md:grid md:grid-cols-2 md:items-stretch'>
        <div className='mb-12 md:mb-0 md:flex md:flex-col'>
          <h2 className='reveal-up heandline-2 md:max-[12ch]:'>
            Contact Me For Collaboration
          </h2>
          <p className= 'text-zinc-400 mt-3 mb-8 max-[50ch] md:max-[30ch] reveal-up'>
            Reach out today to discuss your project needs
            and start collabotating on something!
          </p>
          <div className='flex items-center gap-2 mt-auto'>
            {socialinks.map(({href,icon},key)=>(
                <a key={key}  href={href} target='_blank' className='reveal-up w-12 h-12 grid place-items-center ring-inset ring-2 ring-zinc-50/5 rounded-lg transition-colors hover:bg-zinc-50 hover:text-zinc-950 active:bg-zinc-50/80'>
                    {icon}
                </a>
            ))}
          </div>
        </div>
        <form action="https://getform.io/f/bgdjmrpa" method='POST' className='xl:pl-10 2xl:pl-20'>
            <div className='md:grid md:items-center md:grid-cols-2 md:gap-2'>
              <div className='mb-4'>
                <label htmlFor="name" className=' label reveal-up'>
                  Name
                </label>
                <input type="text" name='name' id='name' autoComplete='name' required placeholder='Islam Magdy' className='text-field block bg-zinc-800 outline-none w-full px-3 py-3 text -sm rounded-xl ring-1 ring-inset ring-transparent transition-shadow hover:ring-zinc-50/5 focus:ring-sky-400 focus:ring-2 ' />
              </div>
              <div className='mb-4'>
                <label htmlFor="email" className=' label reveal-up'>
                  Email
                </label>
                <input type="email" name='email' id='email' autoComplete='email' required placeholder='islamsadik13121989@gmail.com' className='reveal-up text-field bg-zinc-800 block outline-none w-full px-3 py-3 text -sm rounded-xl ring-1 ring-inset ring-transparent transition-shadow hover:ring-zinc-50/5 focus:ring-sky-400 focus:ring-2 ' />
              </div>
            </div>
            <div className='mb-4'>
              <label htmlFor="message" className='label reveal-up'>
                Message
              </label>
              <textarea name="message" id="message" placeholder='Hi!' required className='text-field block resize-y min-h-20 max-h-50 bg-zinc-800 outline-none w-full px-3 py-3 text -sm rounded-xl ring-1 ring-inset ring-transparent transition-shadow hover:ring-zinc-50/5 focus:ring-sky-400 focus:ring-2'></textarea>
            </div>
            <button type='submit' className=' btn btn-primary w-full'>
              Submit
            </button>
        </form>
      </div>
    </section>
  )
}

export default Contact