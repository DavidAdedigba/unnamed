import { useState } from "react";

import HeroSection from "../../@/components/home/HeroSection"
import ProjectSection from "../../@/components/home/Projects"

export default function Home() {

    const [ isDarkMode ] = useState<boolean>(() => {
        return localStorage.getItem("theme") === "dark"
    });
    
    return (

        <>
            <HeroSection />

            {/* <article className="flex flex-col gap-2.5">

                <div className=" bg-blue-950 w-65 flex items-start gap-2.5 p-2 rounded-[3px]">
                    <div className="size-10 rounded-full bg-black" />
                    <div className="">
                        <h3 className=" text-(--text-h)">Love yourself</h3>
                        <p className="">Justin Bieber</p>
                    </div>
                </div>

                <div className="relative">

                    <div className="bg-green-950 size-65 relative z-10 rounded-[3px]">

                    </div>
                    <div className="bg-black size-65 left-5 absolute z top-0 rounded-full" />
                </div>
            </article> */}
            <ProjectSection isDarkMode={isDarkMode} />
        </>
    )
}