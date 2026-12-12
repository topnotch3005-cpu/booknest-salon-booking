import { useStaff } from "../hooks/useStaff";
import { useContext, useEffect, useState } from "react";
import { slotContext } from "../App";


function StaffList(){

    const { staffList, loading, error} = useStaff();

    const[filterList, setFilterList] = useState<any[]>([])

    const{ slot, setSlot} = useContext(slotContext)

    function selectingService(id: string){
      const selectedStaff = staffList.filter(s => s._id === id)

      setSlot(prev =>({...prev, staff: selectedStaff[0].name}))
    }

    useEffect(() =>{
        if(!slot.service){
         return setFilterList(staffList)
        }
        setFilterList(
            staffList.filter(s => s.services.includes(slot.service))
        )
    }, [staffList, slot.service])

    if(loading) return <p>Loading...</p>
    if(error) return <p>Error... {error}</p>

    return(
        <div className="flex flex-col gap-2 lg:gap-8">
        <div className="text-center">
            <p className="font-bold text-2xl lg:text-4xl">Staff Management</p>
            <a>From hair care to beauty treatments, we've got you covered</a>
        </div>
        {filterList.length === 0 && <div className="flex justify-center items-center">
            <a className="text-2xl">No Staff available</a></div>}
         <section className="grid grid-cols-[repeat(auto-fit,minmax(120px,180px))] lg:grid-cols-[repeat(auto-fit,minmax(250px,320px))] gap-2 lg:gap-8 w-[100%] justify-center p-2 lg:p-8">
                {filterList.map(staff =>(
                    <article className={`flex flex-col gap-2 shadow-xl rounded-[12px] overflow-hidden rounded-[8px] p-2 lg:p-4 
                    ${slot?.staff === staff.name ? "bg-[var(--primary)] border-[var(--primary-hover)] border-[2px]" : "bg-[var(--bg-card)] border-[var(--primary-hover)] border-[2px]"}`}
                    onClick={() =>selectingService(staff._id)}>
                    <div className="h-[55%] lg:h-[250px]  w-[100%] bg-blue-100">
                            <img className="h-full w-full" src={`${import.meta.env.VITE_API__URL}/uploads/${staff.profile}`} alt={staff.name} />
                    </div>
                    <div className="flex flex-col">
                        <a>{staff.name}</a>
                        <a>{staff.role}</a>
                    </div>
                    <div className="flex flex-col gap-2">
                        <a>Services -</a>
                        <div className="flex gap-2 flex-col lg:flex-row">
                        {staff.services.map((s: string)=>(
                            <div className="flex">
                            <a className="border p-2 rounded-[8px]">{s}</a>
                            </div>
                        ))}</div>
                    </div>
                    </article>
                ))}
            </section>
            </div>
        
    )
}

export default StaffList;