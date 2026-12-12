import { useRef, useState, useEffect } from "react"

import AdminHeader from "../adminComponents.tsx/adminHeader";
import AdminPageHeader from "../adminComponents.tsx/adminPageHeader";

interface Form {
    profile: string,
    name: string,
    email: string,
    phone: string,
    role: string,
    services: string[],
    speciality: string,
    isAvailable: boolean,
}

interface Staff {
    _id: string,
    profile: string,
    name: string,
    email: string,
    phone: string,
    role: string,
    services: string[],
    speciality: string,
    isAvailable: boolean,
    createdAt: string
}


function StuffPage(){

    const [stuffForm, setStuffForm] = useState<Form>({
    profile: "",
    name: "",
    email: "",
    phone: "",
    role: "",
    services: [],
    speciality: "",
    isAvailable: true,
    })
    const [updatingStuffForm, setUpdatingStuffForm] = useState<Staff>({
    _id: "",
    profile: "",
    name: "",
    email: "",
    phone: "",
    role: "",
    services: [],
    speciality: "",
    isAvailable: true,
    createdAt: "",
    })
    const serviceRef = useRef<HTMLInputElement>(null)
    const[staffList, setStaffList] = useState<Staff[]>([])
    const[showForm, setShowForm] = useState<boolean>(false)
    const[updatingStaffId, setUpdatingStaffId] = useState("")


    const[image, setImage] = useState<File | string | null>(null)
    const[preview, setPreview] = useState<string | null>(null);


    function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setStuffForm(prev => ({
        ...prev,
        [name]:
        type === "checkbox" ? checked :
        type === "number" ? Number(value) :
        value,
    }));
    }

    function handleChange2(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setUpdatingStuffForm(prev => ({
        ...prev,
        [name]:
        type === "checkbox" ? checked :
        type === "number" ? Number(value) :
        value,
    }));
    }

    function addService(){
        const serviceToAdd = serviceRef.current?.value.trim();
        if(!serviceToAdd) return;

        setStuffForm(prev => ({...prev, services: [...prev.services, serviceToAdd]}))

        serviceRef.current!.value = "";
    }

    function addService2(){
        const serviceToAdd = serviceRef.current?.value.trim();
        if(!serviceToAdd) return;

        setUpdatingStuffForm(prev => ({...prev, services: [...prev.services, serviceToAdd]}))

        serviceRef.current!.value = "";
    }

    function removeService(index: number){
        setStuffForm(prev => ({...prev, services: prev.services.filter((_,i) => i !== index)}))
    }

    function removeService2(index: number){
        setUpdatingStuffForm(prev => ({...prev, services: prev.services.filter((_,i) => i !== index)}))
    }

    async function GetStaff(){
      try{
        const response = await fetch(`${import.meta.env.VITE_API__URL}/stuff`)
        const data = await response.json()
        setStaffList(data)
        console.log(data)
        }
    catch(error){
        console.log(error)
    }
    }

    async function addStuff(e: React.FormEvent<HTMLFormElement>){
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append("name", stuffForm.name)
            formData.append("email", stuffForm.email)
            formData.append("phone", stuffForm.phone)
            formData.append("role", stuffForm.role)
            formData.append("speciality", stuffForm.speciality)
            formData.append("services", JSON.stringify(stuffForm.services))
            formData.append("isAvailable", String(stuffForm.isAvailable))
            if(image) formData.append("profile", image)
            const response = await fetch(`${import.meta.env.VITE_API__URL}/stuff/add`,{
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            console.log(data)
        }
        catch(error){
            console.log(error)
        }

}
    async function updateStuff(e: React.FormEvent<HTMLFormElement>){
        e.preventDefault();
        try {
            const response = await fetch(`${import.meta.env.VITE_API__URL}/stuff/update`,{
                method: 'POST',
                headers:{
                    'content-type': 'application/json'
                },
                body: JSON.stringify({updatingStaffId, updatingStuffForm})
            });

            const data = await response.json();

            console.log(data)
        }
        catch(error){
            console.log(error)
        }

}
    async function deletingStaff(id: string){
        try {
            const response = await fetch(`${import.meta.env.VITE_API__URL}/stuff/delete`,{
                method: 'POST',
                headers:{
                    'content-type': 'application/json'
                },
                body: JSON.stringify({id})
            });

            const data = await response.json();

            console.log(data)
            setStaffList(data.list)
        }
        catch(error){
            console.log(error)
        }

}

    function handleFileChange(e: React.ChangeEvent<HTMLInputElement>){
        setImage(e.target.files?.[0] ?? null);
    }

    useEffect(() => {GetStaff()}, [])

    useEffect(() => {
        if(updatingStaffId === ""){
            setUpdatingStuffForm({
            _id: "",
            profile: "",
            name: "",
            email: "",
            phone: "",
            role: "",
            services: [],
            speciality: "",
            isAvailable: true,
            createdAt: ""
            })
        }
        else{
            const newService = staffList.filter(s => s._id === updatingStaffId)

            setUpdatingStuffForm(newService[0])
        }
    }
        ,[updatingStaffId])
    
    useEffect(() =>{
        if(!(image instanceof File)){
            setPreview(image || null);
            return;
        }
        const url = URL.createObjectURL(image);
        setPreview(url);
        return () => URL.revokeObjectURL(url)
    },[image])

    return(
        <div className="flex flex-1 flex-col w-full overflow-auto">
            <div>
            <AdminHeader />
            <section className="flex justify-between items-center py-2 px-4">
                <AdminPageHeader heading1="Our Staff" heading2="Manage your salon staff and their details" />
                <div onClick={() => setShowForm(!showForm)} className="bg-[var(--primary)] text-white p-2 rounded-[4px] flex justify-center items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus preview-icon"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                    <a>Add Staff</a>
                </div>
            </section>
            </div>
            <section>
            {!showForm ? staffList.length !== 0 ? <section className="flex flex-col gap-2 p-2">
                <div className="flex bg-gray-400 p-2 font-bold gap-2">
                    <div className="flex-1"><a>Photo</a></div>
                    <div className="flex-1"><a>Name</a></div>
                    <div className="flex-1"><a>Phone</a></div>
                    <div className="flex-1"><a>Specialty</a></div>
                    <div className="flex-1"><a>Status</a></div>
                    <div className="flex-1"><a>Joined On</a></div>
                    <div className="flex-1"><a>Actions</a></div>
                </div>
            {staffList.map((staff) =>(
                <div className="flex p-2 items-center gap-2">
                    <div className="flex-1">
                        <div className="rounded-full overflow-hidden w-[50%]">
                        <img src={`${import.meta.env.VITE_API__URL}/uploads/${staff.profile}`} alt="imgae" />
                        </div>
                    </div>
                    <div className="flex-1 flex flex-col">
                        <a className="font-semibold">{staff.name}</a>
                        <a>{staff.email}</a>
                        </div>
                    <div className="flex-1"><a>{staff.phone}</a></div>
                    <div className="flex-1"><a>{staff.speciality}</a></div>
                    <div className="flex-1 flex justify-start items-center w-full"><div className={`p-2 rounded-[12px] border 
                    ${staff.isAvailable ? "border-green-400 bg-green-400/10 text-green-700" : "border-red-400 bg-red-400/10 text-red-700"}`}
                    ><a>{staff.isAvailable ? "On" : "Off"}</a></div></div>
                    <div className="flex-1"><a>{new Date(staff.createdAt).toLocaleDateString()}</a></div>
                    <div className="flex-1 flex items-center gap-2">
                    <div className="border p-1 rounded-[4px] flex justify-center items-center" onClick={() => {setUpdatingStaffId(staff._id); setShowForm(!showForm)}}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-pen preview-icon"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/></svg>
                    </div>
                    <div className="border p-1 rounded-[4px] flex justify-center items-center bg-red-300" onClick={() => {deletingStaff(staff._id)}}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trash preview-icon"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    </div>
                </div>
                </div>
                ))}
                </section>: <a>no Staff</a>: <></>
            }
            {showForm && updatingStaffId === "" ? <form className="flex flex-col p-4 gap-4" onSubmit={addStuff}>
                <div className="flex gap-8">
                <div className="flex-1 flex justify-center items-cemter">
                        <a>Profile image</a>
                        {!image ? <label htmlFor="serviceImage" className="flex flex-col justify-center items-center bg-gray-300 p-2 border border-dotted border-black rounded-full w-[40%] h-[80%]">
                            <div>
                                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-cloud-upload preview-icon"><path d="M12 13v8"/><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="m8 17 4-4 4 4"/></svg>
                            </div>
                            <p>Click to upload</p>
                            <a>SVG, PNG, JPG, (Max 2MB)</a>
                        </label>
                        : 
                        <label htmlFor="serviceImage" >
                            <img 
                            src={preview ?? undefined}
                            alt="Service preview"
                            className="h-45 w-full rounded-[8px]"/>

                        </label>
}
                        <input id="serviceImage" className="hidden" type="file" name="image" accept="image/*" onChange={handleFileChange} />
                    </div>
                <div className="flex-1 flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                    <a>Name</a>
                    <input placeholder="Name" className="border rounded-[4px] p-2" name="name" value={stuffForm.name} onChange={(e) => handleChange(e)} />
                </div>
                <div className="flex flex-col gap-2">
                    <a>Email</a>
                    <input placeholder="email" className="border rounded-[4px] p-2" name="email" value={stuffForm.email} onChange={(e) => handleChange(e)} />
                </div>
                <div className="flex flex-col gap-2">
                    <a>Phone</a>
                    <input placeholder="phone" className="border rounded-[4px] p-2" name="phone" value={stuffForm.phone} onChange={(e) => handleChange(e)} />
                </div>
                </div>
                </div>
                <div className="flex gap-8">
                <div className="flex-1 flex flex-col gap-2">
                    <a>Role</a>
                    <input placeholder="role" className="border rounded-[4px] p-2" name="role" value={stuffForm.role} onChange={(e) => handleChange(e)} />
                </div>
                <div className="flex-1 flex flex-col gap-2">
                    <a>Speciality</a>
                    <input placeholder="speciality" className="border rounded-[4px] p-2" name="speciality" value={stuffForm.speciality} onChange={(e) => handleChange(e)} />
                </div>
                </div>
                <div className="flex-1 flex flex-col gap-2">
                    <a>Services</a>
                    <div className="flex">
                    <input placeholder="service" className="flex-1 border rounded-[4px] p-2" ref={serviceRef} name="service" />
                    <a className="flex justify-center items-center p-2 border" onClick={addService} >add</a>
                    </div>
                    <div className="flex gap-2">
                        {stuffForm.services.map((f,i) =>(
                            <div key={i} className="flex bg-[var(--bg-primary)] border p-2 gap-2">
                            <a className="text-md font-bold">{f}</a>
                            <a onClick={() =>removeService(i)} className="text-red-400">X</a>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="flex gap-2 items-center">
                    <a>isAvailable</a>
                    <input
                        id="isAvailable"
                        className="peer hidden"
                        type="checkbox"
                        name="isAvailable"
                        checked={stuffForm.isAvailable}
                        onChange={handleChange}
                        />
                        <label
                        htmlFor="isAvailable"
                        className="block relative h-[20px] w-[45px] cursor-pointer rounded-[20px] bg-gray-300
                            transition-colors peer-checked:bg-[var(--primary)]
                            after:absolute after:left-[2px] after:top-[2.5px] after:h-[15px] after:w-[15px]
                            after:rounded-full after:bg-white after:transition-transform
                            peer-checked:after:translate-x-[26px]"
                        ></label>
                </div>
                <button type="submit" className="flex justify-center items-center p-2 text-lg bg-[var(--primary)] text-white self-end rounded-[8px]
                hover:bg-[var(--primary-hover)]">add</button>
            </form>: <></>}
            {showForm && updatingStaffId !== "" ?
            <form onSubmit={updateStuff} className="flex flex-col p-4 gap-4">
                <div className="flex gap-8">
                <div className="flex-1 flex justify-center items-cemter">
                        <a>Profile image</a>
                        {!image ? <label htmlFor="serviceImage" className="flex flex-col justify-center items-center bg-gray-300 p-2 border border-dotted border-black rounded-full w-[40%] h-[80%]">
                            <div>
                                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-cloud-upload preview-icon"><path d="M12 13v8"/><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="m8 17 4-4 4 4"/></svg>
                            </div>
                            <p>Click to upload</p>
                            <a>SVG, PNG, JPG, (Max 2MB)</a>
                        </label>
                        : 
                        <label htmlFor="serviceImage" >
                            <img 
                            src={preview ?? undefined}
                            alt="Service preview"
                            className="h-45 w-full rounded-[8px]"/>

                        </label>
}
                        <input id="serviceImage" className="hidden" type="file" name="image" accept="image/*" onChange={handleFileChange} />
                    </div>
                    <div className="flex-1 flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                    <a>Name</a>
                    <input placeholder="Name" className="border rounded-[4px] p-2" name="name" value={updatingStuffForm.name} onChange={(e) => handleChange2(e)} />
                </div>
                <div className="flex flex-col gap-2">
                    <a>Email</a>
                    <input placeholder="email" className="border rounded-[4px] p-2" name="email" value={updatingStuffForm.email} onChange={(e) => handleChange2(e)} />
                </div>
                <div className="flex flex-col gap-2">
                    <a>Phone</a>
                    <input placeholder="phone" className="border rounded-[4px] p-2" name="phone" value={updatingStuffForm.phone} onChange={(e) => handleChange2(e)} />
                </div>
                </div>
                </div>
                <div className="flex gap-8">
                <div className="flex-1 flex flex-col gap-2">
                    <a>Role</a>
                    <input placeholder="role" className="border rounded-[4px] p-2" name="role" value={updatingStuffForm.role} onChange={(e) => handleChange2(e)} />
                </div>
                <div className="flex-1 flex flex-col gap-2">
                    <a>Speciality</a>
                    <input placeholder="speciality" className="border rounded-[4px] p-2" name="speciality" value={updatingStuffForm.role} onChange={(e) => handleChange2(e)} />
                </div>
                </div>
                <div>
                    <a>Services</a>
                    <div className="flex">
                    <input placeholder="service" className="flex-1 border rounded-[4px] p-2" 
                    ref={serviceRef} name="service" />
                    <a className="flex justify-center items-center p-2 border" onClick={addService2} >add</a>
                    </div>
                    <div>
                        {updatingStuffForm.services.map((f,i) =>(
                            <div key={i} className="flex bg-[var(--bg-primary)] border p-2 gap-2">
                            <a className="text-md font-bold">{f}</a>
                            <a onClick={() =>removeService2(i)} className="text-red-400">X</a>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <a>isAvailable</a>
                       <input
                        id="isAvailable"
                        className="peer hidden"
                        type="checkbox"
                        name="isAvailable"
                        checked={updatingStuffForm.isAvailable}
                        onChange={handleChange2}
                        />
                        <label
                        htmlFor="isAvailable"
                        className="block relative h-[20px] w-[45px] cursor-pointer rounded-[20px] bg-gray-300
                            transition-colors peer-checked:bg-[var(--primary)]
                            after:absolute after:left-[2px] after:top-[2.5px] after:h-[15px] after:w-[15px]
                            after:rounded-full after:bg-white after:transition-transform
                            peer-checked:after:translate-x-[26px]"
                        ></label>
                </div>
                <button type="submit" className="flex justify-center items-center p-2 text-lg bg-[var(--primary)] text-white self-end rounded-[8px]
                hover:bg-[var(--primary-hover)]">Update</button>
            </form>: <></>}
            </section>

        </div>
    )
}

export default StuffPage;