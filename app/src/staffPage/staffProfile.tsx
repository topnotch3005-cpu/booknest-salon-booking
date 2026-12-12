import { useEffect, useContext, useState } from "react";

import DateFilter from "../staffComponents/DateFilter";
import { roleContext, tokenContext } from "../App";
import { toast } from "react-toastify";


function StaffProfile(){

    const {token, setToken} = useContext(tokenContext)
    const{role, setRole} = useContext(roleContext)

    const [profile, setProfile] = useState<any>({})
    const [appointments, setAppointments] = useState<any>([])

    const[date, setDate] = useState(() =>new Date().toLocaleDateString("en-CA"))

    async function getStaffProfile(){
        if(!token) return;
        console.log(date)
            try {
                const response = await fetch(`${import.meta.env.VITE_API__URL}/user/staffProfile`, {
                    method: 'POST',
                    headers: { 
                        'authorization': `Bearer ${token}`,
                        'content-type': 'application/json' },
                });
    
                const data = await response.json();
                setProfile(data.profile[0])
                getAppointments()
    
                if (!response.ok) {
                    throw new Error(data.message || 'Request failed');
                    reLogin()
                }
                } 
            catch (error) {
                console.error(error instanceof Error ? error.message : 'Something went wrong');
                reLogin()

                }
    }

    async function getAppointments(){
        if(!token) return;
        console.log(date)
            try {
                const response = await fetch(`${import.meta.env.VITE_API__URL}/user/staffAppointments?date=${date}`, {
                    method: 'POST',
                    headers: { 
                        'authorization': `Bearer ${token}`,
                        'content-type': 'application/json' },
                });
    
                const data = await response.json();
                setAppointments(data.appointment)
                
                if (!response.ok) {
                    throw new Error(data.message || 'Request failed');
                    reLogin()
                }
                } 
            catch (error) {
                console.error(error instanceof Error ? error.message : 'Something went wrong');
                reLogin()

                }
    }
    
    async function reLogin(){
                    try {
                        const response = await fetch(`${import.meta.env.VITE_API__URL}/user/reLogin`, {
                            method: 'POST',
                            headers: { 
                                'authorization': `Bearer ${token}`,
                                'content-type': 'application/json' },
                            credentials: 'include',
                        });
            
                        const data = await response.json();
                        setToken(data.accessToken)
                        localStorage.setItem("token", data.accessToken)
            
                        if (!response.ok) {
                            throw new Error(data.message || 'Request failed');
                            setToken("")
                    localStorage.removeItem("token")
                            
                        }
                        } 
                    catch (error) {
                        console.error(error instanceof Error ? error.message : 'Something went wrong')
                        setToken("")
                    localStorage.removeItem("token")
    
                }
            }
    
    async function logOut(){
                    try {
                        const response = await fetch(`${import.meta.env.VITE_API__URL}/user/logout`, {
                            method: 'POST',
                            headers: { 
                                'authorization': `Bearer ${token}`,
                                'content-type': 'application/json' },
                            credentials: 'include',
                        });
            
                        const data = await response.json();
                        toast.success(data.message)
                        setToken("")
                    localStorage.removeItem("token")
                      setRole("user")
                      localStorage.removeItem("role")
    
            
                        if (!response.ok) {
                            throw new Error(data.message || 'Request failed');
                            
                        }
                        } 
                    catch (error) {
                        console.error(error instanceof Error ? error.message : 'Something went wrong')
    
                }
            }

    useEffect(() =>{
        getStaffProfile()
    },[])
    useEffect(() =>{
       getAppointments()
    },[date])
    return(
        <div className="w-full p-4">
            <div className="flex justify-between items-center border-bt">
                <section className="flex items-center lg:w-[20%]">
                <article>
       <svg width="220" height="55" viewBox="0 0 220 55"
     xmlns="http://www.w3.org/2000/svg">

  <g fill="none" stroke="#C99042"
     stroke-width="2" stroke-linecap="round"
     stroke-linejoin="round">

    <path d="M27 39 C12 30 17 17 27 9 C37 17 42 30 27 39Z"/>

    <path d="M27 39 C12 38 7 29 9 23 C19 25 25 31 27 39Z"/>

    <path d="M27 39 C42 38 47 29 45 23 C35 25 29 31 27 39Z"/>

    <path d="M27 39 L27 13"/>
  </g>

  <text x="58" y="36"
        font-family="Georgia, serif"
        font-size="27"
        font-weight="bold"
        fill="#211D1A">
    Book<tspan fill="#C99042">Nest</tspan>
  </text>

</svg>
            </article>
        </section>
                <div className="border p-2 rounded-[8px]"><a onClick={logOut}>Logout</a></div>
            </div>
            {profile ?
            <div className="flex flex-col items-center lg:flex-row gap-4 p-4">
                <div className="w-48 sm:w-60 aspect-[4/5] shrink-0 overflow-hidden rounded-2xl">
                <img src={`${import.meta.env.VITE_API__URL}/uploads/${profile.profile}`}
                alt={profile.name} 
                className="w-full h-full object-cover pbject-top"/>
                </div>
                <div className="flex flex-1 flex-col gap-4 p-2">
                    <div className="flex flex-col gap-1">
                    <p className="text-4xl font-bold">{profile.name}</p>
                    <a className="text-lg">{profile.email}</a>
                    <a className="text-lg">{profile.phone}</a>
                    </div>
                    <div className="flex flex-col gap-2">
                        <a className="text-lg font-bold">Services you offer</a>
                        <div className="flex gap-2">
                        {profile.services?.map((s: string) =>(
                            <div className="border rounded-[8px] p-2"><a>{s}</a></div>
                        ))}
                        </div>
                    </div>
                </div>
            </div>
            : <></> }
            <div className="flex flex-col gap-4 w-full">
                <div className="flex flex-col rounded-[8px] gap-2 lg:flex-row justify-between items-center bg-[var(--primary)] p-2">
                <a className="text-4xl font-bold text-white lg:text-xl">Appointments</a>
                <div>
                  <DateFilter value={date} onChange={setDate} />
                </div>
                </div>
                {appointments.length !== 0 ?
                <div className="flex flex-col">
                <div className="flex px-2 lg:px-4">
                    <div className="flex-1 font-bold"><a>Service</a></div>
                    <div className="flex-1 font-bold lg:hidden"><a>Time</a></div>
                    <div className="flex-1 font-bold hidden lg:block"><a>Start Time</a></div>
                    <div className="flex-1 font-bold hidden lg:block"><a>End Time</a></div>
                    <div className="flex-1 font-bold hidden lg:block"><a>Date</a></div>
                    <div className="flex-1 font-bold"><a>Note</a></div>
                </div>
                {appointments.map((a: any) =>(
                    <div className="flex px-2 lg:px-4">
                    <div className="flex-1"><a>{a.service}</a></div>
                    <div className="flex-1 lg:hidden"><a>{a.startTime} - {a.endTime}</a></div>
                    <div className="flex-1 hidden lg:block"><a>{a.startTime}</a></div>
                    <div className="flex-1 hidden lg:block"><a>{a.endTime}</a></div>
                    <div className="flex-1 hidden lg:block"><a>{new Date(a.createdAt).toLocaleDateString()}</a></div>
                    <div className="flex-1"><a>{a.notes}</a></div>
                    </div>
                ))}
                </div>:
                <a className="text-center text-2xl font-bold">No appointment today</a>
}

            </div>
        </div>
    )
}

export default StaffProfile;