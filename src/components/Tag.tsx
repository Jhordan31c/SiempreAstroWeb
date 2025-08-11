import { twMerge } from "tailwind-merge";
import type { ComponentPropsWithoutRef } from "react";

export const Tag = (props: ComponentPropsWithoutRef<"div"> & {color?: string}) => {
    const { children, color , className } = props;

    return (
        <div className={twMerge("px-3 py-1.5 uppercase font-heading font-extrabold tracking-wider text-xs bg-cyan-500/15 text-cyan-600 inline-flex rounded-full", color === "lime" && "bg-lime-500/15 text-lime-600", color === "sky" && "bg-sky-500/15 text-sky-600", color === "indigo" && "bg-indigo-500/15 text-indigo-600", className)}>{children}</div>
    )
}