
import React from 'react'


const PortfolioCart = ({imgsrc ,title ,projectlink ,classes}) => {
  return (
    <div className={' relative p-4 rounded-2xl bg-zinc-800 hover:bg-zinc-700/50 active:bg-zinc-700/60 ring-1 ring-inset ring-zinc-50/5 transition-colors'+classes}>
        <figure className='img-box aspect-square rounded-lg mb-4'>
            <img src={imgsrc} title={title} loading='lazy' className='w-full h-full' />
            
        </figure>
        <div className='flex items-center justify-between gap-4'>
            <div>
                <h3 className='title-1 mb-4'>
                    {title}
                </h3>
            </div>
            <div className='w-11 h-11 rounded-lg grid items-center overflow-hidden bg-sky-400 text-zinc-950 shrink-0 '>
                <span className='' aria-hidden="true">
                    <i class="fa-brands fa-google-wallet mx-auto"></i>
                </span>
            </div>
        </div>
        <a href={projectlink} target='_blank' className=' absolute inset-0'></a>
    </div>
  )
}

export default PortfolioCart