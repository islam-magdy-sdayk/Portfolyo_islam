import React from 'react'
import PortfolioCart from './PortfolioCart';
import ecommarc from "./../imgas/New folder/ecommarc.png"
import Portfolioy from "./../imgas/New folder/hero-bg.jpg"
import danil from "./../imgas/New folder/portfolyo-danial.jpg"
import fokyr from "./../imgas/New folder/fokyr.jpg"
import bakry from "./.././imgas/New folder/bakry.jpg"
import login from "./.././imgas/New folder/login.jpg"
import bookmarker from "./.././imgas/New folder/bookmarker.jpg"
import crad from "./.././imgas/New folder/crad.jpg"




const data=[
  {
    imgsrc:ecommarc,
    title:"Ecommarc",
    projectlink:"/"
  },
    {
    imgsrc:Portfolioy,
    title:"Portfolio",
    projectlink:"https://devfolyu.vercel.app/"
  },
    {
    imgsrc:danil,
    title:"Portfolio_danil",
    projectlink:"https://daniels-beige.vercel.app/"
  },
    {
    imgsrc:fokyr,
    title:"fokyr",
    projectlink:"https://fokyr.vercel.app/"
  },
    {
    imgsrc:bakry,
    title:"Bakery",
    projectlink:"https://bakery-smoky-nu.vercel.app/"
  },
    {
    imgsrc:login,
    title:"login",
    projectlink:"https://login-tau-pearl.vercel.app/"
  },
    {
    imgsrc:bookmarker,
    title:"Bookmarker ",
    projectlink:"https://book-marker-lovat.vercel.app/"
  },
    {
    imgsrc:crad,
    title:"Crad",
    projectlink:"https://crud-psi-eight.vercel.app/"
  }
]

const Work = () => {
  return (
    <section className=' section' id='work'>
      <div className=' container'>
        <h2 className='heandline-2 mb-8 reveal-up'>
          My portfolio highlights
        </h2>
        <div className=' grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-5 )]'>
          {data.map(({imgsrc ,title,tags ,projectlink},key)=>(
            <PortfolioCart classes='reveal-up' projectlink={projectlink} key={key} imgsrc={imgsrc} title={title} tags={tags}  />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Work