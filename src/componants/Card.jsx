import React from 'react'


const ratings = new Array(5);
ratings.fill({
    icon:<i class="fa-solid fa-star"></i>,
    style:{fontVariationSettings:'"FILL"1'},
});


const Card = ({contact,nama,imgsrc,company}) => {
  return (
    <div className='bg-zinc-800 p-5 rounded-xl min-w-[320px] flex flex-col lg:min-w-[420px]'>
        <div className='flex items-center gap-1 mb-3'>
            {ratings.map(({icon,style},key)=>(
                <span key={key} style={style} className='symbols-rounded text-yellow-300 text-[18px]'>
                        {icon}
                </span>
            ))}
        </div>
        <p className='text-zinc-400 mb-8'>
            {contact}
        </p>
        <div className='flex items-center gap-2 mt-auto'>
            <figure className='img-box rounded-lg'>
                <img src={imgsrc} width={44} loading='lazy' height={44} alt={nama} className=' img-covar'/>
            </figure>
            <div>
                <p>{nama}</p>
                <p className='text-xs text-zinc-400  tracking-wider'>{company}</p>
            </div>
        </div>

    </div>
  )
}

export default Card