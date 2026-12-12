import type { ReactNode } from "react"

interface homeContext1Props {
    heading1: string,
    heading2: string,
    para: string,
    icon: ReactNode
}

function ContactContext1({heading1,heading2, para, icon}: homeContext1Props){

    return(
        <div className="flex flex-1 items-center gap-4 shadow">
            <div className="flex justify-center items-center p-4 rounded-full bg-[var(--primary)]">
               {icon}
            </div>
            <div>
                <p className="font-bold text-md">{heading1}</p>
                <p className="font-bold text-md">{heading2}</p>
                <a>{para}</a>
            </div>
        </div>
    )
}

export default ContactContext1;