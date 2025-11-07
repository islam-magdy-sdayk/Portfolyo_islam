import React from 'react'
import logo from "./../imgas/New folder/islamee.jpg"


const socials=[
  {
    label:"Home",
    href:"#home"
  },{
    label:"About",
    href:"#about"
  },  {
    label:"Work",
    href:"#work"
  },  {
    label:"Reviews",
    href:"#reviews"
  },  {
    label:"Contact",
    href:"#contact"
  },
]
const sitemap=[
  {
    label:"GitHub",
    href:"https://github.com/islam-magdy-sdayk?tab=repositories"
  },
        {
    label:"Vercel",
    href:"https://vercel.com/islam-magdy-sedik-s-projects"
  },  
    {
    label:"Email",
    href:"https://islamsadik13121989@gmail.com"
  }

]

const Footer = () => {
  return (
    <footer className='section'>
      <div className='container'>
        <div className=' md:grid md:grid-cols-2 reveal-up'>
          <div className='mb-10'>
            <h2 className='headline-1 reveal-up mb-8 md:max-w-[12ch]'>
              let&apos;s work together today!
            </h2>
            <button className='reveal-up btn btn-info'><a href="#home">start project</a></button>

          </div>
          <div className='grid grid-cols-2 gap-4 md:pl-20'>
            <div>
              <p className='mb-2 reveal-up'>
                Sitemap
                
              </p>
              <ul>
                {socials.map(({href,label},key)=>(
                  <li key={key}>
                    <a href={href}  target='_blank' className='reveal-up block text-sm text-zinc-400 py-1 transition-colors hover:text-zinc-200'>{label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className='mb-2 '>
                socials
              </p>
              <ul>
                {sitemap.map(({href,label},key)=>(
                  <li key={key}>
                    <a href={href} className='block text-sm text-zinc-400 py-1 transition-colors hover:text-zinc-200'>{label}</a>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>
        <div className='flex items-center justify-between pt-10 mb-8'>
          <a href="">
            <img src={logo} width={40} height={40} alt="logo" />
          </a>
          <p className='text-zinc-500 text-sm'>
            &copy; 2025 <span className='text-zinc-200'>Codewithsadee</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer