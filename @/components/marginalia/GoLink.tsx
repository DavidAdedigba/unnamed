import { Link } from "react-router-dom"
import { cn } from "../../lib/utils"

import Float from "./Float"

type GoLinkProps = {
    href: string;
    label: string;
    children: React.ReactNode;
    className?: string;
}

export default function GoLink({
    href,
    label,
    children,
    className
}: GoLinkProps) {

    const isExternal = /^https?:\/\//.test(href);

    const classes = cn(
        "inline-block rounded-md transition-transform duration-200",
        "hover:scale-105 active:scale-95",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        className
    )


    return (

        <Float distance={90}>
            {isExternal ? (
                <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={classes}
                >
                    {children}
                </a>
            ): (
                <Link to={href} aria-label={label} className={classes}>
                    {children}
                </Link>
            )}
        </Float>
    )

}