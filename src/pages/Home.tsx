import { useState } from "react";

import HeroSection from "../../@/components/home/HeroSection"
import ProjectSection from "../../@/components/home/Projects"
import NowPlaying from "../../@/components/NowPLaying"

export default function Home() {

    const [ isDarkMode ] = useState<boolean>(() => {
        return localStorage.getItem("theme") === "dark"
    });
    
    return (

        <>
            <HeroSection />
            <NowPlaying />
            <ProjectSection isDarkMode={isDarkMode} />
        </>
    )
}