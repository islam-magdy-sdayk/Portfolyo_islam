import React from 'react'
import Hadars from './componants/Hadars';
import Hero from './componants/Hero';
import About from './componants/About';
import Work from './componants/Work';
import Reviws from './componants/Reviws';
import Contact from './componants/Contact';
import Footer from './componants/Footer';
import {ReactLenis} from 'lenis/react'
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from '@gsap/react';


gsap.registerPlugin(useGSAP ,ScrollTrigger);

const App = () => {
  useGSAP(()=>{
    const elemenes=gsap.utils.toArray('.reveal-up')
    elemenes.forEach((element)=>{
      gsap.to(element,{
        scrollTrigger:{
          trigger:element,
            start:"-200 bottom",
            end:'bottom 80%',
            scrub:true,
        },
        y:0,
        opacity:1,
        duration:1,
        ease:"power2.out"
      })
    })
  });
  return (
    <ReactLenis root>
      <Hadars/>
      <main>
        <Hero/>
        <About/>
        <Work/>
        <Reviws/>
        <Contact/>
      </main>
      <Footer/>
    </ReactLenis>
  )
}

export default App