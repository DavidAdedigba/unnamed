import { useParams } from "react-router-dom"


import { mobileProjects } from "../../@/lib/data"

export default function ProjectDetailsPage() {

    const { slug } = useParams()

    const project = mobileProjects.find((p) => p.slug === slug)

    if(!project) {

        // NOT FOUND PAGE
        return <h1> Project not found! </h1>
    }
    return (
        <main className="">
            
            <section className="controlled-section-no-pad mx-auto">

                {/* VIDEO */}
                <div className="w-full h-112.5 bg-red-900 rounded-[3px]" />

                {/* TEXT */}
                <div className="controlled-section space-y-12">

                    <aside className="md:w-[387px] space-y-6">
                        <p></p>
                        <span className="black-span">{project.title}</span>

                        <p></p>
                        <p>{project.description}</p>
                    </aside>

                    <aside className="grid w-fit grid-cols-[auto_1fr] items-start gap-x-8 gap-y-2">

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
            
        </main>
    )
}