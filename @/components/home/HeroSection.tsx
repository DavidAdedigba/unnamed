import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Typewriter } from "react-simple-typewriter";


import Icon from "../../components/ui/Icon"
import Marginalia from "./Marginalia";

// interface HeroSectionProps {
//     isDarkMode: boolean
// }

export default function HeroSection() {

    const [ isDarkMode,setIsDarkMode ] = useState<boolean>(() => {
        return localStorage.getItem("theme") === "dark"
    });
    return (

        <section>

            <div className="controlled-section space-y-16">

                <header className="w-full flex justify-between items-end">

                    <div className="flex flex-col gap-1">
                        <h3 className="text-(--text-h)">
                            <Typewriter 
                                words={["Óluwadémiladé"]}
                                loop={1}
                                typeSpeed={60}
                                cursor
                                cursorStyle="."
                                cursorBlinking={false}
                            />
                        </h3>
                        <h3 className="text-(--accent-text) text-[20px]">
                            <Typewriter 
                                words={["Frontend Engineer"]}
                                loop={1}
                                typeSpeed={50}
                            />
                        </h3>
                    </div>

                    <span className="text-[15px]">
                        <Typewriter 
                            words={["Lagos, Nigeria."]}
                            loop={1}
                            typeSpeed={50}
                        />
                    </span>
                </header>

                <div className="flex flex-col gap-12 px-1">
                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 1,
                            delay: 0.8,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        I&apos;m a <span className="black-span">front-end engineer with experience in building interfaces that solve real problems, and deliver intuitive user experiences.</span> Generally, I&apos;m the kind of person who enjoys figuring out how things work, whether that&apos;s a piece of software, a business process, large scale systems, music theory, or a skill I&apos;ve decided to learn.
                    </motion.p>
                    <motion.p
                        initial={{ opacity: 0, y: 35 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 1,
                            delay:0.9,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        Curiosity has shaped a lot of what I do. It&apos;s led me to a <span className="black-span">computer science degree,</span> and just constantly looking for better, or to reference Bill Gates, Lazier(I&apos;m kidding) ways to solve problems. I enjoy deep diving into interesting topics(or more specifically, topics I find interesting), and <span className="black-span">turning complex ideas into practical, and useful solutions.</span>
                    </motion.p>

                    {/* LINKS */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{
                            duration: 1.5,
                            delay: 1,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="flex gap-12 items-center"
                    >
                        <Link to="" className="flex justify-center items-center gap-1">
                            <Icon src="/icons/github.svg" />
                            <span>Github</span>
                        </Link>
                        <Link to='' className="flex justify-center items-center gap-1">
                            <img 
                                src={isDarkMode ? "/icons/linkedin-dark.svg" : "/icons/linkedin.svg"} 
                                alt="Github icon" 
                                className="size-4 opacity-100 visited:opacity-100 active:opacity-100 focus:opacity-100"
                            />
                            <span>LinkedIn</span>
                        </Link>
                        <Link to="" className="flex justify-center items-center gap-1">
                            <Icon src="/icons/resume.svg" />
                            <span>Resumé</span>
                        </Link>
                    </motion.div>
                </div>
            </div>

            <Marginalia isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
        </section>
    )
}