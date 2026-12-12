import AdminHeader from "../adminComponents.tsx/adminHeader";
import { useEffect, useState } from "react";
import AdminPageHeader from "../adminComponents.tsx/adminPageHeader";
import { toast } from "react-toastify";

interface Service{
category: string,
description: string, 
duration: number,
isActive: boolean,
image: string,
name: string,
isPopular: boolean,
price: number,
_id: string
}
interface ServiceForm{
category: string,
description: string, 
duration: number,
isActive: boolean,
image: string,
name: string,
isPopular: boolean,
price: number,
}

function ServicesPage(){

    const[serviesList, setServicesList] = useState<Service[]>([])
    const[filteredServiceList, setFilteredServiceList] = useState<Service[]>([])
    const[filter, setFilter] = useState<string>("all")

    const[serviceForm, setServicesForm] = useState<ServiceForm>({
        category: "",
        description: "", 
        duration: 0,
        isActive: false,
        image: "",
        name: "",
        isPopular: false,
        price: 0,
    }
    )
    const[showForm, setShowForm] = useState<boolean>(false)
    const[newCategory, setNewCategory] = useState<boolean>(false)
    const[image, setImage] = useState<File | string | null>(null)
    const[preview, setPreview] = useState<string | null>(null);

    const[categoryList, setCategoryList] = useState<string[]>([])

    const[updatingService, setUpdatingService] = useState<ServiceForm>({
        category: "",
        description: "", 
        duration: 0,
        isActive: false,
        image: "",
        name: "",
        isPopular: false,
        price: 0,
    })
    const[updatingServiceId, setUpdatingServiceId] = useState<string>("")

    async function GetServices(){
      try{
        const response = await fetch(`${import.meta.env.VITE_API__URL}/services`)
        const data = await response.json()
        setServicesList(data)
        setFilteredServiceList(data)
        }
    catch(error){
        console.log(error)
    }
    }
    
    function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) {
    const { name, value, type } = e.target;
    console.log(name)
    
    const checked = (e.target as HTMLInputElement).checked;
    setServicesForm(prev => ({
        ...prev,
        [name]:
        type === "checkbox" ? checked :
        type === "number" ? Number(value) :
        value,
    }));
    }

    function handleFileChange(e: React.ChangeEvent<HTMLInputElement>){
        setImage(e.target.files?.[0] ?? null);
    }
    function handleChange2(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setUpdatingService(prev => ({
        ...prev,
        [name]:
        type === "checkbox" ? checked :
        type === "number" ? Number(value) :
        value,
    }));
    }

    async function addService(e: React.FormEvent<HTMLFormElement>){
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append("name", serviceForm.name)
            formData.append("category", serviceForm.category)
            formData.append("description", serviceForm.description)
            formData.append("duration", String(serviceForm.duration))
            formData.append("isActive", String(serviceForm.isActive))
            formData.append("isPopular", String(serviceForm.isPopular))
            formData.append("price", String(serviceForm.price))
            if(image) formData.append("image", image)
            const response = await fetch(`${import.meta.env.VITE_API__URL}/services/add`,{
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            console.log(data)
            toast.success("added successfully")
            setServicesForm({
            category: "",
            description: "", 
            duration: 0,
            isActive: false,
            image: "",
            name: "",
            isPopular: false,
            price: 0,
        })
        setImage("")
        }
        catch(error){
            console.log(error)
        }

}
    async function updateService(e: React.FormEvent<HTMLFormElement>){
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append("id", updatingServiceId)
            formData.append("name", serviceForm.name)
            formData.append("category", serviceForm.category)
            formData.append("description", serviceForm.description)
            formData.append("duration", String(serviceForm.duration))
            formData.append("isActive", String(serviceForm.isActive))
            formData.append("isPopular", String(serviceForm.isPopular))
            formData.append("price", String(serviceForm.price))
            if(image) formData.append("image", image)
            const response = await fetch(`${import.meta.env.VITE_API__URL}/services/update`,{
                method: 'POST',
                body: formData
            });

            const data = await response.json();
            toast.success("updated successfully")

            console.log(data)
        }
        catch(error){
            console.log(error)
        }

}

    useEffect(() => {GetServices()}, [])

    useEffect(() => {
        if(updatingServiceId === ""){
            setUpdatingService({
            category: "",
            description: "", 
            duration: 0,
            isActive: false,
            image: "",
            name: "",
            isPopular: false,
            price: 0,
            })
            setImage("")
        }
        else{
            const newService = serviesList.filter(s => s._id === updatingServiceId)

            setUpdatingService(newService[0])
            setImage(newService[0].image)
        }
    }
        ,[updatingServiceId])
    
    useEffect(() =>{
        const categories = Array.from(new Set(serviesList.map(s => s.category)))

        setCategoryList(categories)
    }, [serviesList])

    useEffect(() =>{
        if(!(image instanceof File)){
            setPreview(image || null);
            return;
        }
        const url = URL.createObjectURL(image);
        setPreview(url);
        return () => URL.revokeObjectURL(url)
    },[image])

    useEffect(() =>{
        setNewCategory(false)
    }, [showForm])

    useEffect(() =>{
     if(filter === "all"){
       return setFilteredServiceList(serviesList)
     }else{
        setFilteredServiceList(serviesList.filter(s => s.category === filter))
     }
    }, [filter])

    return(
        <div className="flex flex-1 flex-col w-full overflow-auto"> 
            <AdminHeader />
            <section className="flex justify-between items-center py-2 px-4">
                <AdminPageHeader heading1="Our Services" heading2="Manage your salon services here" />
                <div onClick={() => setShowForm(!showForm)} className="bg-[var(--primary)] text-white p-2 rounded-[4px] flex justify-center items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus preview-icon"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                    <a>Add Service</a>
                </div>
            </section>
            {serviesList.length !== 0 ? 
            <section>
            <article className="flex items-center gap-4 px-4">
                <div onClick={() => setFilter("all")}
                className={`${filter === "all" ? "bg-[var(--primary-hover)]": "bg-[var(--primary)]"} rounded-[12px] p-2 flex justify-center items-center`}>
                    <a>ALL</a>
                </div>
                {categoryList.map(c =>(
                    <div onClick={() => setFilter(c)}
                    className={`${filter === c ? "bg-[var(--primary-hover)]": "bg-[var(--primary)]"} rounded-[12px] bg-[var(--primary)] p-2 flex justify-center items-center`}>
                        <a>{c}</a>
                    </div>
                ))}
             
            </article>
            <section className="flex flex-col lg:flex-row">
            <article className={`flex-1 grid ${filteredServiceList.length > 2 ? "grid-cols-[repeat(auto-fit,minmax(300px,1fr))]" :
              "grid-cols-[repeat(auto-fit,minmax(200px,400px))]"
             } gap-4 w-full p-4`}>
            {filteredServiceList.map((s) =>(
                <div className="flex flex-col justify-center gap-2 shadow-xl rounded-[8px] overflow-hidden">
                    <div><img src={`${import.meta.env.VITE_API__URL}/uploads/${s.image}`} alt="imgae" /></div>
                    <div className="flex flex-col gap-4 p-2">
                        <div className="flex flex-col gap-1 items-start">
                        <div className="rounded-[12px] bg-[var(--primary)] py-1 px-2 flex justify-center items-center"><a>{s.category}</a></div>
                        <a className="font-bold">{s.name}</a>
                        <a>{s.description}</a>
                        </div>
                        <div>
                            <div className="flex gap-2 justify-between">

                                <div className="flex gap-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock-9 preview-icon"><circle cx="12" cy="12" r="10"/><path d="M12 6v6H8"/></svg>
                                    <a>{s.duration}m</a>
                                </div>

                                <div className="flex gap-2">
                                    <a>${s.price}</a>
                                </div>
                            </div>
                            <div>

                            </div>
                        </div>
                        <div className="flex gap-2">
                            <div onClick={() => setUpdatingServiceId(s._id)} className="flex-1 flex justify-center border-1 shadow p-2 rounded-[12px]">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-pen preview-icon"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/></svg>
                                <a>Edit</a>
                                </div>
                            <div className="flex-1 flex justify-center border-1 shadow p-2 rounded-[12px] bg-red-400/20 text-red-500">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trash preview-icon"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                                <a>Delete</a>
                                </div>
                        </div>
                    </div>
                </div>
            ))}
            </article>
            {showForm ?
              <article className="flex flex-1 flex-col gap-2 p-4">
                <div className="flex items-center gap-2">
                    <div className="flex justify-center items-center bg-[var(--primary)] rounded-full p-4">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-scissors preview-icon"><circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/></svg>
                    </div>
                    <div className="flex-1">
                    <p className="font-bold text-lg">Add New Service</p>
                    <a>Fill in the details to add a new service</a>
                    </div>
                    <div onClick={() => setShowForm(!showForm)} className="flex justify-end self-start">
                        <a className="font-lg">X</a>
                    </div>
                </div>
                <form onSubmit={addService} className="p-2 flex flex-col gap-2">
                    <div className="flex gap-2">
                    <div className="flex flex-col gap-1">
                        <a>Service Name</a>
                        <input className="border-1 rounded-[8px] p-2" placeholder="Name" name="name" value={serviceForm?.name} onChange={(e) => handleChange(e)} />
                    </div>
                    <div className="flex flex-col gap-1">
                        <a>category</a>
                        {newCategory ? <input placeholder="category" className="border-1 rounded-[8px] p-2" name="category" value={serviceForm?.category} onChange={(e) => handleChange(e)} />
                        :<select name="category" className="border-1 rounded-[8px] p-2" value={serviceForm?.category} onChange={(e) => {if(e.target.value === "__new__"){
                            setNewCategory(true)
                        }else{
                            handleChange(e)
                        }
                        }}>
                            {categoryList.map(c =>(
                                <option>{c}</option>
                            ))}
                            <option value="__new__">New</option>
                        </select>}
                    </div>
                    </div>
                     <div className="flex flex-col gap-1">
                        <a>description</a>
                        <textarea className="border-1 rounded-[8px] p-2" placeholder="description" name="description" value={serviceForm?.description} onChange={(e) => handleChange(e)} />
                    </div>
                    <div>
                        <a>Service image</a>
                        {!image ? <label htmlFor="serviceImage" className="flex flex-col justify-center items-center bg-gray-300 p-2 border border-dotted border-black rounded-[8px]">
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
                    <div className="flex gap-2">
                        <div className="flex flex-col gap-1">
                        <a>price</a>
                        <input className="border-1 rounded-[8px] p-2" type="number" placeholder="price" name="price" value={serviceForm?.price} onChange={(e) => handleChange(e)} />
                    </div>
                    <div className="flex flex-col gap-1">
                        <a>Duration</a>
                        <input className="border-1 rounded-[8px] p-2" placeholder="number" type="number" name="duration" value={serviceForm?.duration} onChange={(e) => handleChange(e)} />
                    </div>
                    </div>
                    <div className="flex items-center">
                        <div className="flex-1 flex flex-col">
                            <a className="font-bold">isActice</a>
                            <a>Show this service as available</a>
                            </div>
                        <input
                        id="isActiveService"
                        className="peer hidden"
                        type="checkbox"
                        name="isActive"
                        checked={serviceForm.isActive}
                        onChange={handleChange}
                        />
                        <label
                        htmlFor="isActiveService"
                        className="relative h-[20px] w-[45px] cursor-pointer rounded-[20px] bg-gray-300
                            transition-colors peer-checked:bg-[var(--primary)]
                            after:absolute after:left-[2px] after:top-[2.5px] after:h-[15px] after:w-[15px]
                            after:rounded-full after:bg-white after:transition-transform
                            peer-checked:after:translate-x-[26px]"
                        ></label>
                    </div>
                    <div className="flex items-center">
                        <div className="flex-1 flex flex-col">
                            <a className="font-bold">isPopular</a>
                            <a>Show this service in popular section</a>
                        </div>
                        <input
                        id="isPopularService"
                        className="peer hidden"
                        type="checkbox"
                        name="isPopular"
                        checked={serviceForm.isPopular}
                        onChange={handleChange}
                        />
                        <label
                        htmlFor="isPopularService"
                        className="relative h-[20px] w-[45px] cursor-pointer rounded-[20px] bg-gray-300
                            transition-colors peer-checked:bg-[var(--primary)]
                            after:absolute after:left-[2px] after:top-[2.5px] after:h-[15px] after:w-[15px]
                            after:rounded-full after:bg-white after:transition-transform
                            peer-checked:after:translate-x-[26px]"
                        ></label>
                        
                    </div>
                    <button type="submit" className="flex justify-center items-center p-2 bg-[var(--primary)] hover:bg-[var(--primary-hover)] w-full rounded-[8px]
                    ">Add</button>
                </form>
            </article>:
            <></>
}
{updatingServiceId !== "" ? 
            <article className="flex flex-col gap-2 p-4">
                 <div className="flex items-center gap-2">
                    <div className="flex justify-center items-center bg-[var(--primary)] rounded-full p-4">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-scissors preview-icon"><circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/></svg>
                    </div>
                    <div className="flex-1">
                    <p className="font-bold text-lg">Edit Service</p>
                    <a>Fill in the details to edit service</a>
                    </div>
                    <div onClick={() => setUpdatingServiceId("")} className="flex justify-end self-start">
                        <a className="font-lg">X</a>
                    </div>
                </div>
                <form onSubmit={updateService} className="p-2 flex flex-col gap-2">
                    <div className="flex gap-2">
                    <div className="flex flex-col gap-1">
                        <a>Name</a>
                        <input className="border-1 rounded-[8px] p-2" placeholder="Name" name="name" value={updatingService?.name} onChange={(e) => handleChange2(e)} />
                    </div>
                    <div className="flex flex-col gap-1">
                        <a>category</a>
                        <input className="border-1 rounded-[8px] p-2" placeholder="category" name="category" value={updatingService?.category} onChange={(e) => handleChange2(e)} />
                    </div>
                    </div>
                    <div className="flex flex-col gap-1">
                        <a>description</a>
                        <textarea className="border-1 rounded-[8px] p-2" placeholder="description" name="description" value={updatingService?.description} onChange={(e) => handleChange2(e)} />
                    </div>
                    <div>
                        <a>image</a>
                        {!image ? <label htmlFor="editserviceImage" className="flex flex-col justify-center items-center bg-gray-300 p-2 border border-dotted border-black rounded-[8px]">
                            <div>
                                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-cloud-upload preview-icon"><path d="M12 13v8"/><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="m8 17 4-4 4 4"/></svg>
                            </div>
                            <p>Click to upload</p>
                            <a>SVG, PNG, JPG, (Max 2MB)</a>
                        </label>
                        : 
                        <label htmlFor="editserviceImage" >
                            <img 
                            src={preview ?? undefined}
                            alt="Service preview"
                            className="h-45 w-full rounded-[8px]"/>

                        </label>
}
                        <input id="editserviceImage" className="hidden" type="file" name="image" accept="image/*" onChange={handleFileChange} />
                    </div>
                    <div className="flex items-center gap-2">
                    <div className="flex flex-col gap-1">
                        <a>price</a>
                        <input className="border-1 rounded-[8px] p-2" type="number" placeholder="price" name="price" value={updatingService?.price} onChange={(e) => handleChange2(e)} />
                    </div>
                    <div>
                        <a>Duration</a>
                        <input className="border-1 rounded-[8px] p-2" placeholder="number" type="number" name="duration" value={updatingService?.duration} onChange={(e) => handleChange2(e)} />
                    </div>
                    </div>

                    <div className="flex flex-items">
                        <div className="flex-1 flex flex-col">
                            <a className="font-bold">isActive</a>
                            <a>Show this service as available</a>
                        </div>
                        <input
                        id="isActiveServiceEdit"
                        className="peer hidden"
                        type="checkbox"
                        name="isActive"
                        checked={updatingService.isActive}
                        onChange={handleChange2}
                        />
                        <label
                        htmlFor="isActiveServiceEdit"
                        className="relative h-[20px] w-[45px] cursor-pointer rounded-[20px] bg-gray-300
                            transition-colors peer-checked:bg-[var(--primary)]
                            after:absolute after:left-[2px] after:top-[2.5px] after:h-[15px] after:w-[15px]
                            after:rounded-full after:bg-white after:transition-transform
                            peer-checked:after:translate-x-[26px]"
                        ></label>
                    </div>
                    <div className="flex flex-items">
                        <div className="flex-1 flex flex-col">
                            <a className="font-bold">isPopular</a>
                            <a>Show this service in popular section</a>
                        </div>
                        <input
                        id="isPopularServiceEdit"
                        className="peer hidden"
                        type="checkbox"
                        name="isPopular"
                        checked={updatingService.isPopular}
                        onChange={handleChange2}
                        />
                        <label
                        htmlFor="isPopularServiceEdit"
                        className="relative h-[20px] w-[45px] cursor-pointer rounded-[20px] bg-gray-300
                            transition-colors peer-checked:bg-[var(--primary)]
                            after:absolute after:left-[2px] after:top-[2.5px] after:h-[15px] after:w-[15px]
                            after:rounded-full after:bg-white after:transition-transform
                            peer-checked:after:translate-x-[26px]"
                        ></label>
                    </div>
                    <button type="submit" className="flex justify-center items-center p-2 bg-[var(--primary)] hover:bg-[var(--primary-hover)] w-full rounded-[8px]"
                    >Add</button>
                </form>
            </article>:
            <></>}

            </section>
            </section>: 
            <div className="flex flex-col gap-4 items-center justify-center w-full min-h-[40vh]">
            <a className="text-2xl">Sorry! Failed to load services</a>
            <div className="border px-2 rounded-[4px]" onClick={() => window.location.reload()}>
                <a>Refresh</a>
            </div>
            </div>}
        </div>
    )
}

export default ServicesPage;