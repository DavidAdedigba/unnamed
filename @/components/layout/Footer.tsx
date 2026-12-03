import { Link } from "react-router-dom"

// import FlipBook from "../features/FlipBook"


interface FooterProps {
    isDarkMode:boolean 
}

export default function Footer({ isDarkMode }: FooterProps ) {

    return (

        <footer className="min-h-screen">

            <aside className="w-full controlled-section-no-pad mx-auto space-y-12">
                
                <header className="flex flex-col items-start">
                    <h1>React Out.</h1>
                    <p className="">
                        Let's build something
                    </p>
                </header>

                <div className="flex flex-col items-start gap-y-6">

                    <div className="w-full flex justify-between items-center">
                       

                        {/* SOCIAL MEDIA LINKS */}
                        <div className="flex gap-4 items-center">
                            <Link to="mailto:daveadedigba@gmail.com">
                                <img src="/icons/gmail.svg" alt="gmail icon" className="size-5" />
                            </Link>
                            <Link to="">
                                <img 
                                    src={isDarkMode ? "/icons/github-dark.svg" : "/icons/github.svg"} 
                                    alt="copy icon" 
                                    className="size-5"
                                />
                            </Link>
                            <Link to="">
                                <img 
                                    src={isDarkMode ? "/icons/linkedin-dark.svg" : "/icons/linkedin.svg"} 
                                    alt="copy icon" 
                                    className="size-5"
                                />
                            </Link>
                            {/* <Link to="">
                                <img 
                                    src={isDarkMode ? "/icons/twitter-dark.svg" : "/icons/twitter.svg"} 
                                    alt="copy icon" 
                                    className="size-5"
                                />
                            </Link> */}
                        </div>

                        {/* <span className=""> &copy; 2026. More about <Link to="" className="text-(--text-h) italic underline">Óluwadémiladé</Link></span> */}
                    </div>

                    <span className=""> &copy; 2026. <Link to="" title="click me!" className="text-(--text-h) italic underline">Óluwadémiladé</Link></span>
                    {/* <FlipBook /> */}
                </div>

                
            </aside>


            {/* FUN PART */}
        </footer>
    )
}