import React from 'react'
import SkillCard from './SkillCard';
import html from './../imgas/html.png'
import css from './../imgas/css.jpg'
import js from './../imgas/js.png'
import node from './../imgas/4990573.png'
import botstrab from './../imgas/Bootstrap_logo.svg.png'
import TailwindCSS from './../imgas/tailwind.png'
import react from './../imgas/react.png'
import naxtjx from './../imgas/nextjs_icon_132160.png'
import githab from './../imgas/images.png'
import vercel from './../imgas/vercel.jpg'
const skill =[{
    imgSrc:html,
    labl:'Html',
    dasc:'Interaction'
},
{
    imgSrc:css,
    labl:'CSS',
    dasc:'User interface'
},{
    imgSrc:js,
    labl:'JavaScript',
    dasc:'Interaction'
},{
    imgSrc:node,
    labl:'ExpressJS',
    dasc:'Node Framework'
},{
    imgSrc:botstrab,
    labl:'Botstrab',
    dasc:'User interface'
},{
    imgSrc:TailwindCSS,
    labl:'TailwindCSS',
    dasc:'User interface'
},{
    imgSrc:react,
    labl:'react',
    dasc:'Framework'
},{
    imgSrc:naxtjx,
    labl:'Naxt.jx',
    dasc:'User interface'
},{
    imgSrc:githab,
    labl:'GitHab',
    dasc:'User interface Framework'
},{
    imgSrc:vercel,
    labl:'Vercel',
    dasc:'User interface'
}]

const Skill = () => {
  return (
    <section className='section'>
        <div className='container'>
            <h2 className='heandline-2 reveal-up'>
                Essential Toopls I Use
            </h2>
            <p className='text-zinc-400 mt-3 mb-8 max-w-[50ch] '>
                Discover the powerful tools and technologies
                Use to create exceptional high-performing
                websites & applications.
            </p>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3'>
                {
                    skill.map(({imgSrc , labl , dasc},key)=>(
                        <SkillCard
                        imgSrc={imgSrc}  labl={labl}  dasc={dasc} key={key} classes='reveal-up'
                        />
                    ))
                }
            </div>
        </div>
    </section>
  )
}

export default Skill