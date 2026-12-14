import { useServices } from "../hooks/useServices";
import { useContext } from "react";
import { slotContext } from "../App";
import { Link } from "react-router-dom";


function ServiceList(){

    const { servicesList, loading, error} = useServices();

    const{ slot, setSlot} = useContext(slotContext)

    if(loading) return <p>Loading...</p>
    if(error) return <p>Error... {error}</p>

    function selectingService(id: string){
      const selectedService = servicesList.filter(s => s._id === id)

      setSlot(prev =>({...prev, service: selectedService[0].name, price: selectedService[0].price, duration: selectedService[0].duration}))
    }


    return(
        <div className="flex flex-col gap-8">
        <div className="text-center">
            <p className="font-bold text-2xl lg:text-4xl">Services Management</p>
            <a>From hair care to beauty treatments, we've got you covered</a>
        </div>
         <section className="grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] lg:grid-cols-[repeat(auto-fit,minmax(380px,1fr))] gap-2 lg:gap-4 w-full p-2 lg:p-4">
                {servicesList.map(service =>(
                    <article className={`h-full flex flex-col lg:flex-row lg:gap-2 shadow-xl rounded-[12px] overflow-hidden 
                    ${slot?.service === service.name ? "bg-[var(--primary)]" : "bg-[var(--bg-card)"}`}>
                    <div className="h-[150px] lg:w-[70%] bg-blue-100 overflow-hidden">
                            <img className="h-full w-full" src={`${import.meta.env.VITE_API__URL}/uploads/${service.image}`} alt={service.name} />
                    </div>
                    <div className="flex flex-col p-2 flex-1 lg:flex-initial">
                    <p className="font-bold">{service.name}</p>
                    <a>{service.description}</a>
                    <Link to="/form" className="h-full mt-auto flex items-end">
                    <div className="flex flex-1 justify-between mt-auto">
                        <a>From <span className="font-bold text-2">${service.price}</span></a>
                        <div onClick={() => selectingService(service._id)}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right preview-icon"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                        </div>
                    </div>
                    </Link>
                    </div>
                    </article>
                    
                ))}
            </section>
            </div>
        
    )
}

export default ServiceList;