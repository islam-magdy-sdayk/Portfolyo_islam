import React from 'react'
import Card from './Card';
import ahmad from "./../imgas/New folder (2)/1 (2).jpg"
import mohand from "./../imgas/New folder (2)/1.jpg"
import hassan from "./../imgas/New folder (2)/2.jpg"
import Ali from "./../imgas/New folder (2)/38eaebb5-3fd5-4c2e-aae8-0638648a9ff2.jpg"
import islam from "./../imgas/New folder (2)/hero.jpg"
import gomaa from "./../imgas/New folder (2)/testimonial-2.jpg"
import samah from "./../imgas/New folder (2)/testimonial-4.jpeg"


import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from '@gsap/react';


gsap.registerPlugin(useGSAP ,ScrollTrigger);





const reviwsary=[
    {
        contact:`Lorem ipsum dolor sit amet consectetur 
                adipisicing elit. Accusantium, eligendi!`,
        nama:"ahmad fathy",
        imgsrc:ahmad,
        company:"pixelforge"
    },    {
        contact:`Lorem ipsum dolor sit amet consectetur 
                adipisicing elit. Accusantium, eligendi!`,
        nama:"mohamd ataf",
        imgsrc:mohand,
        company:"pixelforge"
    },    {
        contact:`Lorem ipsum dolor sit amet consectetur 
                adipisicing elit. Accusantium, eligendi!`,
        nama:"hassan",
        imgsrc:hassan,
        company:"pixelforge"
    },    {
        contact:`Lorem ipsum dolor sit amet consectetur 
                adipisicing elit. Accusantium, eligendi!`,
        nama:"Ali mohamd",
        imgsrc:Ali,
        company:"pixelforge"
    },    {
        contact:`Lorem ipsum dolor sit amet consectetur 
                adipisicing elit. Accusantium, eligendi!`,
        nama:"islam magdy",
        imgsrc:islam,
        company:"pixelforge"
    },    {
        contact:`Lorem ipsum dolor sit amet consectetur 
                adipisicing elit. Accusantium, eligendi!`,
        nama:"gomaa fathy",
        imgsrc:gomaa,
        company:"pixelforge"
    },    {
        contact:`Lorem ipsum dolor sit amet consectetur 
                adipisicing elit. Accusantium, eligendi!`,
        nama:"samah",
        imgsrc:samah,
        company:"pixelforge"
    }
];


const Reviws = () => {

    useGSAP(()=>{
        gsap.to(".scrub-slide ",{scrollTrigger:{
            trigger:".scrub-slide",
            scrub:true
        },
    x:'-1000'})
    })

  return (
    <section id='reviews' className='section overflow-hidden'>
        <div className=' container'>
            <h2 className='heandline-2 reveal-up mb-8'>
                what our customers say
            </h2>
            <div className='scrub-slide flex items-stretch gap-3 w-fit'>
                {reviwsary.map(({contact,nama,imgsrc,company},key)=>(
                <Card contact={contact}  imgsrc={imgsrc}company={company} key={key} nama={nama}/>))}
            </div>

        </div>
    </section>
  )
}

export default Reviws