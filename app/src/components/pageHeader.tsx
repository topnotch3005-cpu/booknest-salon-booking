interface PageHeaderProps {
    smallHeading:String,
    heading: String,
    about: String,
}


function PageHeader({smallHeading, heading, about, }: PageHeaderProps){

    return(
        <div 
        className="flex flex-col items-start w-full lg:min-h-[30vh] md:w-1/2 lg:w-1/3 gap-4">
            <div className="bg-[var(--bg-secondary)] rounded-xl px-2 py-1 border-2 border-[var(--primary-hover)] shadow-inner">
               <a>{smallHeading}</a>
            </div>
            <div className="flex flex-col gap-2">
                <p className="text-2xl font-bold md:text-4xl lg:text-5xl">{heading}</p>
                <a>{about}</a>
            </div>
        </div>
    )
}

export default PageHeader;