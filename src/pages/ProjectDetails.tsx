// ProjectDetailsPage.tsx (replace the whole file)
import { useEffect, useRef, useState } from "react"
import { useParams } from "react-router-dom"

import { mobileProjects } from "../../@/lib/data"

// matches gap-12
const SLIDE_GAP = 12

export default function ProjectDetailsPage() {

    const { slug } = useParams()

    const trackRef = useRef<HTMLDivElement>(null)
    const [ canPrev,setCanPrev ] = useState(false)
    const [ canNext,setCanNext ] = useState(true)

    const project = mobileProjects.find((p) => p.slug === slug)

    const updateButtons = () => {
        const el = trackRef.current
        if(!el) return

        setCanPrev(el.scrollLeft > 0)
        setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 1)
    }

    useEffect(() => {
        updateButtons()
    }, [project])

    if(!project) {

        // NOT FOUND PAGE
        return <h1> Project not found! </h1>
    }

    const scrollByOne = (direction: 1 | -1) => {
        const el = trackRef.current
        const slide = el?.firstElementChild as HTMLElement | null
        if(!el || !slide) return

        el.scrollBy({
            left: direction * (slide.offsetWidth + SLIDE_GAP),
            behavior: "smooth",
        })
    }

    return (
        <main className="">
            
            <section className="controlled-section-no-pad mx-auto">

                {/* VIDEO */}
                <div className="w-full h-112.5 bg-red-900 rounded-[3px]" />

                {/* TEXT */}
                <div className="controlled-section space-y-12">

                    <aside className="md:w-90 mx-auto space-y-6">
                        <p></p>
                        <span className="black-span">{project.title}.</span>

                        <p></p>
                        <p>{project.description}</p>
                    </aside>

                    <aside className="md:w-90 mx-auto grid w-fit grid-cols-[auto_1fr] items-start gap-x-8 gap-y-1">

                        <p>Client</p>
                        <p className="black-span">{project.client}</p>

                        <p>Role</p>
                        <p className="black-span">{project.role}</p>

                        <p>Stack</p>
                        <div className="flex flex-wrap gap-2">
                            {project.tools.map((tool) => (
                                <p key={tool} className="black-span">
                                    {tool}
                                </p>
                            ))}
                        </div>

                        <p>Year</p>
                        <p className="black-span">{project.year}</p>
                    </aside>
                </div>
            </section>

            <article className="w-full px-3 md:px-16 py-12 md:py-16 mx-auto space-y-10">

                <div
                    ref={trackRef}
                    onScroll={updateButtons}
                    className="flex gap-12 overflow-x-auto snap-x snap-mandatory scrollbar-none [&::-webkit-scrollbar]:hidden"
                >
                    {project.carouselImages.map((slide) => (
                        <div key={slide.id} className="shrink-0 snap-start space-y-1">
                            <div className="w-90 h-162.5 rounded-[3px] bg-blue-400" />
                            <p>{slide.title}</p>
                        </div>
                    ))}
                </div>

                {/* BUTTONS */}
                <div className="flex justify-end gap-2">

                    <button
                        onClick={() => scrollByOne(-1)}
                        disabled={!canPrev}
                        type="button"
                        title="Previous slide"
                        className="disabled:opacity-30"
                    >
                        Prev
                    </button>
                    <button
                        onClick={() => scrollByOne(1)}
                        disabled={!canNext}
                        type="button"
                        title="Next slide"
                        className="disabled:opacity-30"
                    >
                        Next
                    </button>
                </div>

            </article>

            <section className="controlled-section-no-pad">
                    
                    <article className="w-full md:w-fit md:mx-auto flex flex-col md:grid md:grid-cols-[auto_1fr] items-start gap-y-10 md:gap-x-10">
                        <p>Credits</p>
                        <div className="flex flex-col md:grid md:grid-cols-[auto_1fr] gap-4 lg:gap-6">
                            
                            <div className="">
                                <p className="">Design</p>
                                <div className="flex gap-1">
                                     {project.designers.map((d) => (
                                        <p key={d.name} className="black-span">{d.name},</p>
                                    ))}
                                </div>
                            </div>

                            <div className="">
                                <p className="">Developer(s)</p>
                                <div className="flex gap-1">
                                     {project.developers.map((d) => (
                                        <p key={d.name} className="black-span">{d.name},</p>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </article>
            </section>
            
        </main>
    )
}