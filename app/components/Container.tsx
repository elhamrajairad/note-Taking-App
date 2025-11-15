import React from "react"

interface IContainerProps {
    children: React.ReactNode,
    className?: string
}
export default function Container({ children, className }: IContainerProps) {
    return (
        <section className={`container px-6 ${className}`}>
            {children}
        </section>
    )
}