import PageHeader from "../components/pageHeader";
import { useContext, useEffect, useState } from "react";
import { useServices } from "../hooks/useServices";

import headerbackground3 from "../assets/header-background-3.jpeg"
import { tokenContext } from "../App";
import { NavLink } from "react-router-dom";

interface bookingsInterface {
    _id: string,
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

}


function Appointment(){

    const[appointmentList, setAppointmentList] = useState<bookingsInterface[]>([])
    const {token, setToken} = useContext(tokenContext)

    const { servicesList, loading, error} = useServices();

    async function findUserProfile(){
            if(!token) return;
                try {
                    const response = await fetch(`${import.meta.env.VITE_API__URL}/user/booking`, {
                        method: 'POST',
                        headers: { 
                            'authorization': `Bearer ${token}`,
                            'content-type': 'application/json' },
                    });
        
                    const data = await response.json();
                    setAppointmentList(data.booking)
        
                    if (!response.ok) {
                        throw new Error(data.message || 'Request failed');
                        
                    }
                    } 
                catch (error) {
                    console.error(error instanceof Error ? error.message : 'Something went wrong')
            }
        }
     
    
        useEffect(() => {findUserProfile()},[token])


    return(
        <div className="flex flex-col gap-8">
            <section 
            style={{backgroundImage: `url(${headerbackground3})`}}
            className="flex flex-col items-start gap-8 p-4 bg-center bg-cover bg-no-repeat pt-24">
                <PageHeader smallHeading="Manage your bookings and stay beautiful" heading="My Appointments" 
                about="Manage your bookings and stay beautiful" />
            </section>
            <section className="flex items-center justify-center">
                {appointmentList.length === 0 && <div className="flex flex-col justify-center items-center gap-4 min-h-[50vh]">
                    <div className="flex justify-center items-center bg-[var(--primary)] p-4 rounded-full"
                    ><svg xmlns="http://www.w3.org/2000/svg" width="58" height="58" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-calendar-days preview-icon"><path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 17h.01"/><path d="M12 17h.01"/><path d="M16 17h.01"/></svg></div>
                    <div className="flex flex-col items-center gap-2">
                        <p className="font-bold text-4xl">No Appointments Yet!</p>
                        <a>Book your next appointment and treat yourself</a>
                    </div>
                    <article className="flex items-center justify-center gap-2 bg-[var(--primary)] text-[var(--bg-primary)] rounded-4xl p-2 hover:bg-[var(--primary-hover)] cursor-pointer
                    transition-all duration-300 ease-in-out">
                    <NavLink to="/Form">Book Appointment</NavLink>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right preview-icon"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                    </article>
                    </div>}
                {appointmentList.length !== 0 && <div className="flex flex-col gap-4 w-full px-8 py-4 lg:py-8">
                   
                            {appointmentList.map(app => {
                            const service = servicesList.find(s => s.name === app.service);

                            return (
                                <div className="flex border rounded-[8px] flex-col lg:flex-row shadow gap-2 p-2 lg:h-[24vh]">
                                <div key={app._id} className="flex justify-center items-center p-2">
                                {service && (
                                    <img
                                    src={`${import.meta.env.VITE_API__URL}/uploads/${service.image}`}
                                    alt={app.service}
                                    className="h-[50%] w-[100%] lg:h-[100%] object-cover rounded"
                                    />
                                )}
                                ...
                                </div>
                            
                            <div className="flex-1 flex flex-col justify-between p-2 px-4 gap-2">
                                <div className="flex justify-between items-center">
                                    <div>
                                    <p className="text-lg font-bold">{app.service}</p>
                                    <a>{app.notes}</a>
                                    </div>
                                    <div className={`rounded-[12px] p-2 ${app.status === "pending" ? "bg-red-400" : "bg-green-400"}`} >
                                        <a>{app.status}</a>
                                    </div>
                                </div>
                                <div className="flex flex-col lg:flex-row lg:justify-between  gap-2">
                                    <div className="flex gap-2 items-center">
                                        <div>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-calendar-days preview-icon"><path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 17h.01"/><path d="M12 17h.01"/><path d="M16 17h.01"/></svg>
                                        </div>
                                        <p>{new Date(app.date).toLocaleDateString()}</p>
                                        <a>(tuesday)</a>
                                    </div>
                                    <div className="flex gap-2 items-center">
                                        <div>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock-9 preview-icon"><circle cx="12" cy="12" r="10"/><path d="M12 6v6H8"/></svg>
                                        </div>
                                        <p>{app.startTime}</p>
                                        <a>{app.duration}</a>
                                    </div>
                                    <div className="flex gap-2 items-center">
                                        <div>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user-round preview-icon"><circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/></svg>
                                        </div>
                                        <p>{app.staff}</p>
                                        <a>(staff)</a>
                                    </div>
                                    <div className="flex gap-2 items-center">
                                        <div>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-tag preview-icon"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/></svg>
                                        </div>
                                        <p>${app.price}</p>
                                        <a>(price)</a>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col gap-2 p-2 px-8 lg:w-[25%]">
                                <div className="flex justify-center items-center py-2 px-4 bg-blue-800 text-white rounded-[12px]">
                                    <a>View Detial</a>
                                </div>
                                <div className="flex justify-center items-center py-2 px-4 bg-[var(--bg-card)] text-black border rounded-[12px]">
                                    <a>Reschedule</a>
                                </div>
                                <div className="flex justify-center items-center py-2 px-4 bg-red-400/40 text-red-800 border border-red-800 rounded-[12px]">
                                    <a>Cancel Appointment</a>
                                </div>
                            </div>

                        </div>
                       
                        );
                })}
                    </div>}
            </section>
        </div>
    )
}

export default Appointment;