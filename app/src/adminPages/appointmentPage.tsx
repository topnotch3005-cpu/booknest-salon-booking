import { useState, useEffect } from "react";
import AdminHeader from "../adminComponents.tsx/adminHeader";
import AdminPageHeader from "../adminComponents.tsx/adminPageHeader";
import { useBookings } from "../hooks/useBookings"

interface slotInterface{

    customer: string,
    service: string,
    duration: number,
    staff: string,
    date: string,
    startTime: string,
    endTime: string,
    price: number,
    status: string,
    notes: string,
    paymentStatus: string,
    createdAt: string
}

function AppointmentPage(){

    const[showForm, setShowForm] = useState(false)

    const { bookingList, loading: bookingsLoading, error: bookingsError } = useBookings();

     const[filteredAppointment, setFilteredAppointment] = useState<slotInterface[]>([])
     const[filterbyCustomer, setFilterbyCustomer] = useState("");
     const[filterbyService, setFilterbyService] = useState("");
     const[filterbyDate, setFilterbyDate] = useState(() =>new Date().toLocaleDateString("en-CA"));
     const[services, setServices] = useState<string[]>([])



useEffect(() =>{
    setFilteredAppointment(bookingList)

    const servicesAvailable = Array.from(new Set(bookingList.map(b => b.service)))
    setServices(servicesAvailable)
},[bookingList])

useEffect(() =>{  
    setFilteredAppointment(bookingList.filter(f => f.customer.includes(filterbyCustomer)))
},[filterbyCustomer])

useEffect(() =>{  
    if(filterbyService === "All") return setFilteredAppointment(bookingList)
    setFilteredAppointment(bookingList.filter(f => f.service === filterbyService))
},[filterbyService])

useEffect(() =>{  
    setFilteredAppointment(bookingList.filter(f => f.createdAt.slice(0, 10) === filterbyDate))
},[filterbyDate])


if (bookingsLoading) return <p>Loading...</p>
if (bookingsError) return <p>Error... {bookingsError}</p>


    return(
        <div className="flex flex-1 flex-col w-full overflow-auto">
            <AdminHeader />
            <section className="flex justify-between items-center py-2 px-4">
                <AdminPageHeader heading1="Customers" heading2="Manage your customers and view their details" />
                <div onClick={() => setShowForm(!showForm)} className="bg-[var(--primary)] text-white p-2 rounded-[4px] flex justify-center items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus preview-icon"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                    <a>Add Customer</a>
                </div>
            </section>
            <section className="flex items-center p-2">
                <input className="flex-1 p-2 bg-gray-300 rounded-[12px]"
                placeholder="search by customer name..." value={filterbyCustomer} onChange={e => setFilterbyCustomer(e.target.value)} />
                <div className="flex-1 flex items-center justify-end gap-2">
                <select className="p-2 border rounded-[8px]" value={filterbyService} onChange={e => setFilterbyService(e.target.value)}>
                    <option>All</option>
                    {services.map(s =>(
                        <option>{s}</option>
                    ))}
                </select>
                <input className="p-2 border rounded-[8px]" type="date" value={filterbyDate} onChange={e => setFilterbyDate(e.target.value)} />
                </div>
            </section>
            <section className="flex flex-col gap-2 p-2">
        {bookingList.length !== 0 && <div className="flex bg-gray-400 p-2">
                <div className="flex-1 font-bold">
                    <a>SNo</a>
                </div>
                <div className="flex-1 font-bold">
                    <a>Customer</a>
                </div>
                <div className="flex-1 font-bold">
                    <a>Service</a>
                </div>
                <div className="flex-1 font-bold">
                    <a>Staff</a>
                </div>
                <div className="flex-1 font-bold">
                    <a>Date & Time</a>
                </div>
                <div className="flex-1 font-bold">
                    <a>Status</a>
                </div>
                <div className="flex-1 font-bold">
                    <a>Action</a>
                </div>
            </div>}
            {filteredAppointment.length === 0 ?
            <a>No Appointments</a> :
            filteredAppointment.map((u,i) =>(
            <div className="flex p-2 items-center">
                <div className="flex-1">
                    <a>{i+1}</a>
                </div>
                <div className="flex-1">
                    <a>{u.customer}</a>
                </div>
                <div className="flex-1">
                    <a>{u.service}</a>
                </div>
                <div className="flex-1">
                    <a>{u.staff}</a>
                </div>
                <div className="flex-1 flex flex-col">
                    <a>{new Date(u.createdAt).toLocaleDateString()}</a>
                    <a>{u.startTime}</a>
                </div>
                <div className="flex-1 flex justify-start items-center">
                    {u.paymentStatus === "paid" && <div className="p-2 rounded-[12px] border border-green-400
                    bg-green-400/10 text-green-700"><a>{u.paymentStatus}</a></div>}
                    {u.paymentStatus === "unpaid" && <div className="p-2 rounded-[12px] border border-red-400
                    bg-red-400/10 text-red-700"><a>{u.paymentStatus}</a></div>}
                </div>
                <div className="flex-1 flex items-center gap-2">
                    <div className="border p-1 rounded-[4px] flex justify-center items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-pen preview-icon"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/></svg>
                    </div>
                    <div className="border p-1 rounded-[4px] flex justify-center items-center bg-red-300">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trash preview-icon"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    </div>
                </div>

            </div>))}
            </section>
        </div>
    )
}

export default AppointmentPage;