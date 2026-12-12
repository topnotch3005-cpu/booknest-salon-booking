import { useContext, useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";

import { tokenContext } from "../App";
import { toast } from "react-toastify";

function Header(){

    const [menu, setMenu] = useState(true)
    const[userName, setUserName] = useState("")

    const[showMenu, setShowMenu] = useState(false)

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
                setUserName(data.name)
    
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

    

    useEffect(() => {findUserProfile()},[])

    return(
        <header className="absolute t-0 flex justify-between items-center w-full py-2 px-4 bg-yellow-500/5 text-[var(--text-primary)] z-1">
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
        <section className="flex-1 justify-center gap-8 hidden lg:flex">
            <NavLink to="/"><article className="font-semibold"><a className="transition-all duration-300 ease-in-out">Home</a>
            <hr className="w-0 h-0.5 border-0 bg-[var(--primary)] transition-all duration-300 ease-in-out" /></article></NavLink>
            <NavLink to="/Services"> <article className="font-semibold"><a className="transition-all duration-300 ease-in-out">Services</a>
            <hr className="w-0 h-0.5 border-0 bg-[var(--primary)] transition-all duration-300 ease-in-out" /></article></NavLink>
            <NavLink to="/About"> <article className="font-semibold"><a className="transition-all duration-300 ease-in-out">About</a>
            <hr className="w-0 h-0.5 border-0 bg-[var(--primary)] transition-all duration-300 ease-in-out" /></article></NavLink>
            <NavLink to="/Contact"> <article className="font-semibold"><a className="transition-all duration-300 ease-in-out">Contact</a>
            <hr className="w-0 h-0.5 border-0 bg-[var(--primary)] transition-all duration-300 ease-in-out" /></article></NavLink>
        </section>
        <section className="flex items-center gap-2">
            <NavLink to="/Form">
            <article className="flex items-center justify-center gap-2 bg-[var(--primary)] text-[var(--bg-primary)] rounded-4xl p-2 hover:bg-[var(--primary-hover)] cursor-pointer
            transition-all duration-300 ease-in-out">
              <a className="hidden lg:block">Book Appointment</a>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right preview-icon"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </article>
              </NavLink>
              {token === "" ?<NavLink className="hidden lg:block" to="/sign">
            <article className="hidden lg:flex items-center justify-center gap-2 bg-[var(--primary)] text-[var(--bg-primary)] rounded-2xl p-2 hover:bg-[var(--primary-hover)] cursor-pointer
            transition-all duration-300 ease-in-out">
              <a className="hidden lg:block">Sign</a>
              </article>
              </NavLink>: <article className="hidden lg:flex items-center justify-center gap-2 bg-[var(--primary)] text-[var(--bg-primary)] rounded-4xl p-2 hover:bg-[var(--primary-hover)] cursor-pointer
            transition-all duration-300 ease-in-out group relative">
                <div className="flex justify-center items-center  rounded-full p-1 px-2 bg-[var(--primary-hover)]">
                    <a className="font-bold">{userName.slice(0,1).toUpperCase()}</a>
                    </div>
                <a>{userName}</a>
                <div className="hidden group-hover:flex flex-col absolute top-full right-0 mt-0 w-44 bg-white text-black rounded-xl shadow-lg p-2 gap-1 z-50">
                <a className="px-3 py-2 rounded hover:bg-gray-100 cursor-pointer">Profile</a>
                <Link to="/appointment" className="px-3 py-2 rounded hover:bg-gray-100 cursor-pointer">Appointments</Link>
                <a className="px-3 py-2 rounded hover:bg-gray-100 cursor-pointer" onClick={() =>{
                setToken("")
                localStorage.removeItem("token")
                logOut()
                }}>Logout</a>
                </div>
                </article>}
            {menu &&
            <div className="lg:hidden flex items-center justify-center cursor-pointer
            transition-all duration-300 ease-in-out relative">
 <div className="block items-center justify-center gap-2 bg-[var(--primary)] text-[var(--bg-primary)] rounded-full p-2 hover:bg-[var(--primary-hover)] cursor-pointer
            transition-all duration-300 ease-in-out" onClick={() => setShowMenu(!showMenu)}>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-menu preview-icon"><path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/></svg>
        </div>
        <section className={`flex-col absolute top-full right-0 mt-0 w-44 bg-white text-black rounded-xl shadow-lg p-2 gap-1 z-50
            ${showMenu ? "flex" : "hidden"}
        `}>
            <NavLink to="/" onClick={() => setShowMenu(!showMenu)}><article className="font-semibold"><a className="transition-all duration-300 ease-in-out">Home</a>
            <hr className="w-0 h-0.5 border-0 bg-[var(--primary)] transition-all duration-300 ease-in-out" /></article></NavLink>
            <NavLink to="/Services" onClick={() => setShowMenu(!showMenu)}> <article className="font-semibold"><a className="transition-all duration-300 ease-in-out">Services</a>
            <hr className="w-0 h-0.5 border-0 bg-[var(--primary)] transition-all duration-300 ease-in-out" /></article></NavLink>
            <NavLink to="/About" onClick={() => setShowMenu(!showMenu)}> <article className="font-semibold"><a className="transition-all duration-300 ease-in-out">About</a>
            <hr className="w-0 h-0.5 border-0 bg-[var(--primary)] transition-all duration-300 ease-in-out" /></article></NavLink>
            <NavLink to="/Contact" onClick={() => setShowMenu(!showMenu)}> <article className="font-semibold"><a className="transition-all duration-300 ease-in-out">Contact</a>
            <hr className="w-0 h-0.5 border-0 bg-[var(--primary)] transition-all duration-300 ease-in-out" /></article></NavLink>
             {token === "" ?
            <NavLink to="/sign"> <article className="font-semibold"><a className="transition-all duration-300 ease-in-out">Sign</a>
            <hr className="w-0 h-0.5 border-0 bg-[var(--primary)] transition-all duration-300 ease-in-out" /></article></NavLink>:
            <>
            <NavLink to="/appointment" onClick={() => setShowMenu(!showMenu)}><article className="font-semibold">
            <a className="transition-all duration-300 ease-in-out">Appointments</a>
            <hr className="w-0 h-0.5 border-0 bg-[var(--primary)] transition-all duration-300 ease-in-out" />
            </article>
            </NavLink>
            <article className="lg:hidden flex items-center justify-center gap-2 bg-[var(--primary)] text-[var(--bg-primary)] rounded-4xl p-2 hover:bg-[var(--primary-hover)] cursor-pointer
            transition-all duration-300 ease-in-out group relative">
                <div className="flex items-center gap-1">
                <div className="flex justify-center items-center  rounded-full p-1 px-2 bg-[var(--primary-hover)]">
                    <a className="font-bold">{userName.slice(0,1).toUpperCase()}</a>
                    </div>
                <a>{userName}</a>
                </div>
                <div className="px-3 py-2 rounded hover:bg-gray-100 cursor-pointer" onClick={() =>{
                setToken("")
                localStorage.removeItem("token")
                logOut()
                setShowMenu(!showMenu)
                }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-log-out preview-icon"><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/></svg>
                </div>
                </article>
            </>
}

        </section>
        </div>}
        </section>
        
        
        </header>
    )
}

export default Header;