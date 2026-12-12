import { NavLink } from "react-router-dom";
import { roleContext, tokenContext } from "../App";
import { useContext } from "react";
import { toast } from "react-toastify";

function AdminNav(){

    const {role, setRole} = useContext(roleContext)
    const {token, setToken} = useContext(tokenContext)

        async function findUserProfile(){
            if(!token) return;
                try {
                    const response = await fetch(`${import.meta.env.VITE_API__URL}/user/profile`, {
                        method: 'POST',
                        headers: { 
                            'authorization': `Bearer ${token}`,
                            'content-type': 'application/json' },
                    });
        
                    const data = await response.json();
                    console.log(data)
        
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
    
            
                        if (!response.ok) {
                            throw new Error(data.message || 'Request failed');
                            
                        }
                        } 
                    catch (error) {
                        console.error(error instanceof Error ? error.message : 'Something went wrong')
    
                }
            }

    return(
        <div className="bg-black flex flex-col text-white h-[100vh]">
            <section className="flex flex-col items-center py-4 px-8">
                <svg className="w-20 h-20" viewBox="7 5 40 40"
     xmlns="http://www.w3.org/2000/svg">

  <g fill="none" stroke="#C99042"
     stroke-width="2" stroke-linecap="round"
     stroke-linejoin="round">

    <path d="M27 39 C12 30 17 17 27 9 C37 17 42 30 27 39Z"/>

    <path d="M27 39 C12 38 7 29 9 23 C19 25 25 31 27 39Z"/>

    <path d="M27 39 C42 38 47 29 45 23 C35 25 29 31 27 39Z"/>

    <path d="M27 39 L27 13"/>
  </g>
                </svg>
                <a className="text-#211D1A text-[32px] font-bold">Book<span className="text-[#C99042]">Nest</span></a>
                <a>Salon Admin</a>
                </section>

            <section className="flex flex-col justify-center gap-2 p-2 hidden lg:flex">
            <NavLink to="/">
            <article className="adminNav flex items-center gap-4 rounded-[12px] p-2 transition-all duration-300 ease-in-out">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-house preview-icon"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
                <a>DashBoard</a>
            </article></NavLink>
            <NavLink to="/appointmentPage">
            <article className="adminNav flex items-center gap-4 rounded-[12px] p-2 transition-all duration-300 ease-in-out">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-calendar-days preview-icon"><path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 17h.01"/><path d="M12 17h.01"/><path d="M16 17h.01"/></svg>
                <a>Appointments</a>
            </article></NavLink>
            <NavLink to="/servicesPage">
            <article className="adminNav flex items-center gap-4 rounded-[12px] p-2 transition-all duration-300 ease-in-out">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-scissors preview-icon"><circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/></svg>
                <a>Services</a>
            </article></NavLink>
            <NavLink to="/stuffPage">
            <article className="adminNav flex items-center gap-4 rounded-[12px] p-2 transition-all duration-300 ease-in-out">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users-round preview-icon"><path d="M18 21a8 8 0 0 0-16 0"/><circle cx="10" cy="8" r="5"/><path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"/></svg>
                <a>Staff</a>
            </article></NavLink>
            <NavLink to="/customerPage">
            <article className="adminNav flex items-center gap-4 rounded-[12px] p-2 transition-all duration-300 ease-in-out">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users-round preview-icon"><path d="M18 21a8 8 0 0 0-16 0"/><circle cx="10" cy="8" r="5"/><path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"/></svg>
                <a>Customers</a>
            </article></NavLink>
            <NavLink to="/settingPage">
            <article className="adminNav flex items-center gap-4 rounded-[12px] p-2 transition-all duration-300 ease-in-out">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-settings preview-icon"><path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/></svg>
                <a>Settings</a>
            </article></NavLink>
        </section>
        <section className="mt-auto p-2">
            <div className="bg-[var(--bg-transparent)] p-2 rounded-[8px] flex justify-center items-center gap-2" onClick={() =>{setRole("user"); localStorage.removeItem("role");
                setToken("")
                localStorage.removeItem("token")
                logOut()
            }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-log-out preview-icon"><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/></svg>
                <a>Logout</a>
            </div>
        </section>
        </div>
    )
}

export default AdminNav;