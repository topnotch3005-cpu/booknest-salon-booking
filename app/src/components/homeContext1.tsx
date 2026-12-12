import type { ReactNode } from "react"

interface homeContext1Props {
    heading: string,
    para: string,
    icon: ReactNode
}

function HomeContext1({heading, para, icon}: homeContext1Props){

    return(
        <div className="flex flex-1 justify-center items-center gap-2">
            <div className="flex justify-center items-center p-2 rounded-full ">
               {icon}
            </div>
            <div>
                <p className="font-bold text-md">{heading}</p>
                <a>{para}</a>
            </div>
        </div>
    )
}

export default HomeContext1;