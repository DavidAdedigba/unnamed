import { motion } from "motion/react"
import { useEffect } from "react"

import FunctionAction from "../marginalia/FunctionAction"
import RetroTV from "../marginalia/Retrotv"

import { machinery } from "../../lib/data"
import DotGrid from "../DotGrid"
import Float from "../marginalia/Float"

interface MarginaliaProps {
    isDarkMode: boolean
    // setIsDarkMode: ( value:boolean ) => void
    setIsDarkMode: React.Dispatch<React.SetStateAction<boolean>>
}

export default function Marginalia({ isDarkMode,setIsDarkMode }: MarginaliaProps) {

    useEffect(() => {
        document.documentElement.classList.toggle("dark", isDarkMode);
        localStorage.setItem("theme", isDarkMode ? "dark" : "light")
    }, [isDarkMode])

    return (
        <motion.article 
            initial={{ opacity:0 }}
            animate={{ opacity:1 }}
            transition={{ duration:1.5, delay:1 }}
            className="w-full min-h-screen overflow-hidden"
        >
            <div 
                className="relative w-full h-[83svh] px-0!"
            >

                {/* BG */}
                <DotGrid
                    baseColor={isDarkMode ? "#010101" : "#F5F5F2"}
                    activeColor={isDarkMode ? "#FFFFFF" : "#FFFFFF"}
                    shape="circle"
                    dotSize={3}
                    gap={18}
                    proximity={100}
                    strength={0.3}
                    bounce={0.7}
                    tension={0.5}
                    returnDuration={0.8}
                    shockRadius={320}
                    shockStrength={5}
                    swell={0.8}
                    stretch={0.5}
                    glow={0.5}
                    fade={0}
                    intro
                    opacity={1}
                    mouseInteraction
                    clickShock
                    className="z-10"
                />

                {/* CONTENT LAYER */}
                <div className="bg-transparent absolute inset-0 z-20 pointer-events-none px-0!">

                    <h2 className="lg:absolute top-4 left-1/2 lg:-translate-x-1/2">MARGINALIA</h2>

                    <FunctionAction
                        onActivate={() => console.log("Game pad")}
                        label="Game pad"
                        className="w-35 absolute top-4 lg:left-[27%] rotate-15 pointer-events-auto"
                    >
                        <img
                            src="/images/controller-2.png"
                            alt="Game controller"
                            className="w-full"
                        />
                    </FunctionAction>

                    <FunctionAction
                        onActivate={() => console.log("Up the Chels")}
                        label="Up the F-ing Chels"
                        className="w-[40%] lg:w-[10%] absolute top-15 -right-10 lg:right-1/12 pointer-events-auto"
                    >
                        <img
                            src="/images/chelsea.png"
                            alt="Chelsea FC logo"
                            aria-label="Chelsea FC logo"
                            className="w-full"
                        />
                    </FunctionAction>
                </div>
                
            </div>

            <ul className="bg-[#ffffff] border border-[#f5f5f5] w-max flex gap-12 items-center py-4 animate-marquee">
                {[...machinery,...machinery].map((tool,index) => (
                    <li key={index} className="flex items-center gap-2 shrink-0">
                        <img src={tool.img} alt={`${tool.tool}'s icon`} className="size-4" />
                        <span className="">{tool.tool}</span>
                    </li>
                ))}
            </ul>

        </motion.article>
    )
}

