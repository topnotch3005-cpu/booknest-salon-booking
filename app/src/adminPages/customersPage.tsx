import { useState, useEffect } from "react";
import AdminHeader from "../adminComponents.tsx/adminHeader";
import AdminPageHeader from "../adminComponents.tsx/adminPageHeader";
import { useCustomers } from "../hooks/useCustomer"
import { toast } from "react-toastify";

interface user{

    _id: string,
    name: string,
    email: string,
    password: string,
    role: string,
    createdAt: string
}

interface signForm{
    name: string,
    email: string,
    password: string,
    role: string,
}

function CustomersPage(){

     const[signForm, setsignForm] = useState<signForm>({
            name: "",
            email: "",
            password: "",
            role: "",
        })

    const[showForm, setShowForm] = useState(false)
    const[filteredList, setFilteredList] = useState<user[]>([])
    const[filter,setFilter] = useState('')

    const { customerList, loading: customersLoading, error: customersError } = useCustomers();

    function handleChange(e : React.ChangeEvent<HTMLInputElement | HTMLSelectElement>){
        setsignForm({...signForm, [e.target.name]: e.target.value})
    }

       async function handleSubmit(e: React.FormEvent<HTMLFormElement>){
            e.preventDefault();
            console.log(signForm)
            try {
                const response = await fetch(`${import.meta.env.VITE_API__URL}/user/add`, {
                    method: 'POST',
                    headers: { 'content-type': 'application/json' },
                    body: JSON.stringify(signForm),
                });
    
                const data = await response.json();
                console.log(data)
                setsignForm({
                    name: "",
                    email: "",
                    password: "",
                    role: "user"
                })
    
                if (!response.ok) {
                    throw new Error(data.message || 'Request failed');
                }
    
                toast.success(data.message || 'User added!');
                } 
            catch (error) {
                toast.error(error instanceof Error ? error.message : 'Something went wrong');
                }
    }


    
useEffect(() =>{
 setFilteredList(customerList)
},[customerList])

useEffect(() =>{
 setFilteredList(customerList.filter(c => c.name.includes(filter)))
},[filter])

      if (customersLoading) return <p>Loading...</p>
if (customersError) return <p>Error... {customersError}</p>

    return(
        <div className="flex flex-1 flex-col w-full">
            <AdminHeader />
            <section className="flex justify-between items-center py-2 px-4">
                <AdminPageHeader heading1="Customers" heading2="Manage your customers and view their details" />
                <div onClick={() => setShowForm(!showForm)} className="bg-[var(--primary)] text-white p-2 rounded-[4px] flex justify-center items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus preview-icon"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                    <a>Add Customer</a>
                </div>
            </section>
            {!showForm &&
            <><section className="flex items-center p-2">
                <input className="flex-1 p-2 bg-gray-300 rounded-[12px]" placeholder="search by name" value={filter} onChange={e => setFilter(e.target.value)} />
            </section>
            <section className="flex flex-col gap-2 p-2">
        {customerList.length !== 0 && <div className="flex bg-gray-400 p-2 font-bold gap-2">
                <div className="flex-1">
                    <a>SNo</a>
                </div>
                <div className="flex-1">
                    <a>Name</a>
                </div>
                <div className="flex-1">
                    <a>Email</a>
                </div>
                <div className="flex-1">
                    <a>Role</a>
                </div>
                <div className="flex-1">
                    <a>Joined On</a>
                </div>
                <div className="flex-1">
                    <a>Action</a>
                </div>
                
            </div>}
            {filteredList.length === 0 ?
            <a>No user</a> :
            filteredList.map((u,i) =>(
            <div className="flex items-center">
                <div className="flex-1">
                    <a>{i+1}</a>
                </div>
                <div className="flex-1">
                    <a>{u.name}</a>
                </div>
                <div className="flex-1">
                    <a>{u.email}</a>
                </div>
                <div className="flex-1 flex justify-start items-center">
                    {u.role === "user" && <div className="p-2 rounded-[12px] border border-green-400
                    bg-green-400/10 text-green-700"><a>{u.role}</a></div>}
                    {u.role === "staff" && <div className="p-2 rounded-[12px] border border-sky-400
                    bg-sky-400/10 text-sky-700"><a>{u.role}</a></div>}
                    {u.role === "admin" && <div className="p-2 rounded-[12px] border border-red-400
                    bg-red-400/10 text-red-700"><a>{u.role}</a></div>}
                </div>
                <div className="flex-1">
                    <a>{new Date(u.createdAt).toLocaleDateString()}</a>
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
            </>}
            {showForm && <div className="grid grid-cols-[1fr_2fr] gap-4 p-2">
            <section className="flex flex-col gap-2 p-2 pt-0">
        {customerList.length !== 0 && <div className="flex bg-gray-400 p-2 font-bold gap-2 rounded-[8px]">
            <div className="font-semibold font-xl">
                <a>All Customers</a>
            </div>  
            </div>}
            {filteredList.length === 0 ?
            <a>No user</a> :
            filteredList.map((u,i) =>(
            <div className="flex items-center gap-4 p-2 border rounded-[8px]">
                <div>
                    <a>{i+1}</a>
                </div>
                <div className="flex flex-col">
                    <a>{u.name}</a>
                    <a>{u.email}</a>
                  
                    <a>Joined {new Date(u.createdAt).toLocaleDateString()}</a>
                </div>
                <div className="ml-auto">
                     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right preview-icon"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </div>
            </div>))}
            </section>
            <section className="border rounded-[8px] p-2">
              <div className="flex gap-2">
                <div>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user-round-plus preview-icon"><path d="M2 21a8 8 0 0 1 13.292-6"/><circle cx="10" cy="8" r="5"/><path d="M19 16v6"/><path d="M22 19h-6"/></svg>
                </div>
                <p className="font-semibold text-xl">Add Customer</p>
              </div>
              <form className="p-4 flex flex-col gap-2" onSubmit={(e) => handleSubmit(e)}>
              <div className="flex flex-col gap-1">
                <a className="font-semibold" >Full Name</a>
                <input className="text-lg w-full border rounded-[8px] p-2" value={signForm.name} onChange={e => handleChange(e)} name="name" />
              </div>
              <div>
                <a className="font-semibold" >Email</a>
                <input className="text-lg w-full border rounded-[8px] p-2" value={signForm.email} onChange={e => handleChange(e)} name="email" />
              </div>
              <div>
                <a className="font-semibold">Password</a>
                <input className="text-lg w-full border rounded-[8px] p-2" value={signForm.password} onChange={e => handleChange(e)} name="password" />
              </div>
              <div>
                <a className="font-semibold">Role</a>
                <select className="text-lg w-full border rounded-[8px] p-2" value={signForm.role} onChange={e => handleChange(e)} name="role">
                    <option>user</option>
                    <option>admin</option>
                    <option>staff</option>
                    </select>
              </div>
              <div className="flex justify-end gap-2">
                <button className="border p-2 px-4 rounded-[8px]" onClick={(e) =>{ e.preventDefault();
                    setsignForm({
                        name: "",
                        email: "",
                        password: "",
                        role: "user"
                    })
                }}>Reset</button>
                <button className="border p-2 px-4 rounded-[8px] bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)]" type="submit">Add</button>
              </div>
              </form>
            </section>
            </div>}
        </div>
    )
}

export default CustomersPage;