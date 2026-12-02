import { cn } from "../../lib/utils"
import Float from "./Float"

interface ActionProps {
    onActivate:() => void,
    label: string,
    children: React.ReactNode,
    pressed?: boolean,
    className?: string
}

export default function FunctionAction({
    onActivate,
    label,
    children,
    pressed,
    className
}: ActionProps ) {

    return (
        <Float distance={50}>
            <button
                type="button"
                onClick={onActivate}
                aria-label={label}
                aria-pressed={pressed}
                className={cn(
                    "inline-block cursor-pointer rounded-md transition-transform duration-200",
                    "hover:scale-105 active:scale-95",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
                    className
                )}
            >
                {children}
            </button>
        </Float>
    )
}