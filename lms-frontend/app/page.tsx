'use client'
import React,{FC} from "react"
import Heading from "./utills/Heading";
import Hero from "./components/Route/Hero"

interface Props{}

const Page : FC<Props> = (props) => {
  return(

    <div>
      <Heading
      title="Lms Becodemy"
      description="Lms Becodemy is platform to leran and get knowledge about coding"
      keywords="Programming, nextjs, redux"
      />
      <Hero/>
</div>
    
    
  )
}

export default Page;