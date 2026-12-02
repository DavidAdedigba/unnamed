import { useState } from "react";

import HeroSection from "../../@/components/home/HeroSection"
import ProjectSection from "../../@/components/home/Projects"

export default function Home() {

    const [ isDarkMode,setIsDarkMode ] = useState<boolean>(() => {
        return localStorage.getItem("theme") === "dark"
    });
    
    return (

        <>
            <HeroSection isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
            <ProjectSection isDarkMode={isDarkMode} />
        </>
    )
}