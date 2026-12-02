import { motion } from "motion/react"
import Float from "../marginalia/Float"

import RetroTV from "../marginalia/Retrotv"

import { machinery } from "../../lib/data"
import DotGrid from "../DotGrid"

interface MarginaliaProps {
    isDarkMode: boolean
}

export default function Marginalia({ isDarkMode }: MarginaliaProps) {

    return (
        <motion.article 
            initial={{ opacity:0 }}
            animate={{ opacity:1 }}
            transition={{ duration:1.5, delay:1 }}
            className="w-full min-h-screen overflow-hidden"
        >
            <div style={{ width: '100%', height: '600px', position: 'relative' }}>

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
                <div className="w-full absolute top-4 z-20">
                    <h2 className="">Marginalia</h2>

                    <div className="w-full relative">
                        {/* <RetroTV src="" className="w-100 absolute bottom-0 left-[25%] z-20" loop /> */}
                        <Float>
                            <RetroTV src="" className="w-6/11 lg:w-100 absolute bottom-0 lg:left-[25%] z-20" loop />
                        </Float>
                    </div>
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