interface headings{
    heading1: string,
    heading2: string,
}

function AdminPageHeader({heading1, heading2}: headings){

    return(
        <div>
            <p className="text-2xl font-bold">{heading1}</p>
            <a>{heading2}</a>
        </div>
    )
}

export default AdminPageHeader;