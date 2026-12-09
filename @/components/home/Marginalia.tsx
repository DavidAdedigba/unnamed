import { motion } from "motion/react"
import { useEffect } from "react"

import FunctionAction from "../marginalia/FunctionAction"
import GoLink from "../marginalia/GoLink"
import RetroTV from "../marginalia/Retrotv"
import NowPlaying from "../NowPLaying"

import { machinery } from "../../lib/data"
import DotGrid from "../DotGrid"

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
            className="w-full min-h-screen flex flex-col overflow-hidden"
        >
            <div 
                className="relative w-full h-[83svh] overflow-hidden"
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

                    <h2 className="absolute top-4 left-1/2 -translate-x-1/2">MARGINALIA</h2>

                    {/* CONTROLLER */}
                    <FunctionAction
                        onActivate={() => console.log("Game pad")}
                        label="Game pad"
                        className="w-25 lg:w-35 absolute top-6 md:top-10 md:left-1/12 lg:left-3/11 rotate-15 pointer-events-auto"
                    >
                        <img
                            src="/images/controller-2.png"
                            alt="Game controller"
                            className="w-full"
                        />
                    </FunctionAction>

                    {/* MUSIC PLAYER */}
                    <div className="absolute left-10 lg:left-50 top-35 md:top-25 pointer-events-auto">
                        <NowPlaying />
                    </div>

                    {/* TV */}
                    <FunctionAction
                        onActivate={() => console.log("cue scene")}
                        label="The reason I started watching anime"
                        className="w-35 md:w-50 lg:w-100 absolute sm:-bottom-160 -bottom-165 md:-bottom-205 lg:-bottom-160 pointer-events-auto"
                    >
                        <RetroTV src="/videos/test.mp4" className="w-full" autoPlay/>
                    </FunctionAction>

                    {/* ZENFIPAY */}
                    <GoLink
                        href="https://zenfipay.com"
                        label="Current employment"
                        className="w-10 md:w-25 absolute top-100 left-1/6 md:left-2/6 pointer-events-auto"
                    >
                        <img
                            src="/images/zenfipay-2.png"
                            alt="Zenfipay logo"
                            className="w-full"
                        />
                    </GoLink>

                    {/* ME */}
                    <FunctionAction
                        onActivate={() => console.log("This is dave")}
                        label="Different shades of Demi"
                        className="absolute left-1/2 -translate-x-1/2"
                    >
                        Okay
                    </FunctionAction>

                    {/* CHELSEA LOGO */}
                    <FunctionAction
                        onActivate={() => console.log("Up the Chels")}
                        label="Up the F-ing Chels"
                        className="w-35 lg:w-[10%] absolute top-15 -right-10 lg:right-1/12 pointer-events-auto"
                    >
                        <img
                            src="/images/chelsea.png"
                            alt="Chelsea FC logo"
                            aria-label="Chelsea FC logo"
                            className="w-full"
                        />
                    </FunctionAction>

                    {/* PERFUME */}
                    <GoLink
                        href="https://amouage.com/en-africa/products/new-outlands"
                        label="Favourite perfume at the moment."
                        className="w-40 md:w-65 absolute right-0 lg:right-[20%] top-50 md:top-85 lg:top-50 pointer-events-auto"
                    >
                        <img
                            src="/images/outlands.png"
                            alt="Perfume bottle image"
                            className="w-full"
                        />
                    </GoLink>

                    {/* BATMAN */}
                    <FunctionAction
                        onActivate={() => setIsDarkMode((prev) => !prev)}
                        label="World's greatest detective"
                        pressed={isDarkMode}
                        className="w-35 md:w-50 absolute right-0 sm:-bottom-160 -bottom-170 md:-bottom-227 lg:-bottom-170 pointer-events-auto"
                    >
                        <img
                            src="/images/batman.png"
                            alt="Batman image that switches to dark mode"
                            className="w-full"
                        />
                    </FunctionAction>
                </div>
                
            </div>

            <div>
                <ul className="bg-[#ffffff] border border-[#f5f5f5] w-max flex gap-12 items-center py-4 animate-marquee">
                    {[...machinery,...machinery].map((tool,index) => (
                        <li key={index} className="flex items-center gap-2 shrink-0">
                            <img src={tool.img} alt={`${tool.tool}'s icon`} className="size-4" />
                            <span className="">{tool.tool}</span>
                        </li>
                    ))}
                </ul>
            </div>

        </motion.article>
    )
}

