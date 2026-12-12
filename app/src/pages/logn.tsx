import { useContext, useState } from "react";
import signBackground from "../assets/sign-background.jpeg"
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

import { roleContext, tokenContext } from "../App";

interface signInForm{
    name: string,
    email: string,
    password: string,
}

interface LoginForm{
    email: string,
    password: string,
}

function Login(){

    const[isLogin, setIsLogin] = useState(false)

    const[signInForm, setsignInForm] = useState<signInForm>({
        name: "",
        email: "",
        password: ""
    })
    const[LoginForm, setLoginForm] = useState<LoginForm>({
        email: "",
        password: ""
    })
    const[show, setShow] = useState(false)

    const {role, setRole} = useContext(roleContext)
    const {token, setToken} = useContext(tokenContext)

    function handleChange(e : React.ChangeEvent<HTMLInputElement>){
        setsignInForm({...signInForm, [e.target.name]: e.target.value})
    }
    function handleChange2(e : React.ChangeEvent<HTMLInputElement>){
        setLoginForm({...LoginForm, [e.target.name]: e.target.value})
    }

    async function addUser(e: React.FormEvent<HTMLFormElement>){
        e.preventDefault();
        try {
            const response = await fetch(`${import.meta.env.VITE_API__URL}/user/add`, {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify(signInForm),
            });

            const data = await response.json();
            console.log(data)

            if (!response.ok) {
                throw new Error(data.message || 'Request failed');
            }

            toast.success(data.message || 'User added!');
            } 
        catch (error) {
            toast.error(error instanceof Error ? error.message : 'Something went wrong');
            }
}
    async function findUser(e: React.FormEvent<HTMLFormElement>){
        e.preventDefault();
        try {
            const response = await fetch(`${import.meta.env.VITE_API__URL}/user/find`, {
                method: 'POST',
                credentials: 'include',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify(LoginForm),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Request failed');
            }
            setRole(data.role)
            setToken(data.accessToken)
            localStorage.setItem("role", data.role)
            localStorage.setItem("token", data.accessToken)

            setTimeout(() => window.location.href = "/",500)

            

            toast.success(data.message || 'User added!');
            } 
        catch (error) {
            toast.error(error instanceof Error ? error.message : 'Something went wrong');
            }
}

    return(
        <div 
        style={{backgroundImage: `url(${signBackground})`}}
        className="z-2 bg-center bg-cover bg-no-repeat min-h-[100vh] flex justify-end p-4"
        >
        {isLogin ? 
        <form onSubmit={findUser} className="bg-[var(--bg-transparent)] p-4 px-12 flex flex-col justify-center items-center gap-4 shadow-xl w-full lg:w-[500px]">
                <div className="flex flex-col items-center">
                <svg className="w-24 h-24" viewBox="7 5 40 40"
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
                </div>
                <div className="text-center flex flex-col gap-1">
                    <p className="text-[28px] font-bold">Welcome Back</p>
                    <a>Login to book your next appointment</a>
                </div>
                <div className="flex items-center border rounded-[8px] p-2 w-full gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail preview-icon"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>
                    <input className="outline-none text-lg w-full" placeholder="Email Address" name="email" value={LoginForm.email} onChange={(e)=> handleChange2(e)} />
                </div>
                <div className="flex items-center border rounded-[8px] p-2 w-full gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-lock preview-icon"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                    <input type={show ? "text" : "password"} className="outline-none text-lg w-full" placeholder="Password" name="password" value={LoginForm.password} onChange={(e)=> handleChange2(e)} />
                    {show ? <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-eye preview-icon" onClick={() => setShow(!show)}><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>
                    : <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-eye-closed preview-icon" onClick={() => setShow(!show)}><path d="m15 18-.722-3.25"/><path d="M2 8a10.645 10.645 0 0 0 20 0"/><path d="m20 15-1.726-2.05"/><path d="m4 15 1.726-2.05"/><path d="m9 18 .722-3.25"/></svg>}
                </div>
                <div className="flex justify-between items-center w-full">
                    <div className="flex items-center gap-2">
                        <input type="checkbox" />
                        <a>Remember me</a>
                    </div>
                    <div>
                        <a>Forget Password</a>
                    </div>
                </div>
                <button type="submit" className="bg-[var(--primary)] w-full rounded-[12px] text-white p-2 hover:bg-[var(--primary-hover)]">Login</button>
                <div>
                    <a>Or continue with</a>
                </div>
                <div className="flex gap-4">
                    <div className="border py-2 px-4 rounded-[8px] flex justify-center items-center">Google</div>
                    <div className="border py-2 px-4 rounded-[8px] flex justify-center items-center">Apple</div>
                </div>
                <div>
                    <a>Don't have an account? <span className="text-[var(--primary-hover)] cursor-pointer hover:text-[var(--primary)]" onClick={() => {setIsLogin(!isLogin); setShow(false)}}>Sign up</span></a>
                </div>
            </form>:
            <form onSubmit={addUser} className="bg-[var(--bg-transparent)] p-4 px-12 flex flex-col justify-center items-center gap-4 shadow-xl w-full lg:w-[500px]">
                <div className="flex flex-col items-center">
                <svg className="w-24 h-24" viewBox="7 5 40 40"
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
                </div>
                <div className="text-center flex flex-col gap-1">
                    <p className="text-[28px] font-bold">Welcome</p>
                    <a>Login to book your next appointment</a>
                </div>
                <div className="flex items-center border rounded-[8px] p-2 w-full gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user preview-icon"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    <input className="outline-none bg-transparent text-lg w-full" placeholder="Your Full Name" name="name" value={signInForm.name} onChange={(e) => handleChange(e)} />
                </div>
                <div className="flex items-center border rounded-[8px] p-2 w-full gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail preview-icon"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>
                    <input className="outline-none text-lg w-full" placeholder="Email Address" name="email" value={signInForm.email} onChange={(e) => handleChange(e)} />
                </div>
                <div className="flex items-center border rounded-[8px] p-2 w-full gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-lock preview-icon"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                    <input type={show ? "text" : "password"} className="outline-none text-lg w-full" placeholder="Password" name="password" value={signInForm.password} onChange={(e) => handleChange(e)} />
                     {show ? <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-eye preview-icon" onClick={() => setShow(!show)}><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>
                    : <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-eye-closed preview-icon" onClick={() => setShow(!show)}><path d="m15 18-.722-3.25"/><path d="M2 8a10.645 10.645 0 0 0 20 0"/><path d="m20 15-1.726-2.05"/><path d="m4 15 1.726-2.05"/><path d="m9 18 .722-3.25"/></svg>}
                </div>
                <div className="flex justify-between items-center w-full">
                    <div className="flex items-center gap-2">
                        <input type="checkbox" />
                        <a>Remember me</a>
                    </div>
                    <div>
                        <a>Forgot Password</a>
                    </div>
                </div>
                <button type="submit" className="bg-[var(--primary)] w-full rounded-[12px] text-white p-2 hover:bg-[var(--primary-hover)]">Login</button>
                <div>
                    <a>Or continue with</a>
                </div>
                <div className="flex gap-4">
                    <div className="border py-2 px-4 rounded-[8px] flex justify-center items-center">Google</div>
                    <div className="border py-2 px-4 rounded-[8px] flex justify-center items-center">Apple</div>
                </div>
                <div>
                    <a>Adready have an account? <span className="text-[var(--primary-hover)] cursor-pointer hover:text-[var(--primary)]" onClick={() => {setIsLogin(!isLogin); setShow(false)}}>Sign in</span></a>
                </div>
            </form>}

        </div>
    )
}

export default Login;