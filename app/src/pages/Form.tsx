import { useEffect, useState, useContext, useRef } from "react";
import ServiceList from "../components/servicesList";

import notificationPage from "../assets/notification-background.jpeg"

import { DayPicker } from "@daypicker/react";
import { toast } from "react-toastify";

import { slotContext, tokenContext } from "../App";
import { format } from "date-fns";
import StaffList from "../components/staffList"

import { useServices } from "../hooks/useServices";
import { Link } from "react-router-dom";

const slotsTime = [{time:"9:00 AM", available: true},{time: "9:30 AM", available: true},
                    {time:"10:00 AM", available: true},{time: "10:30 AM", available: true},
                    {time:"11:00 AM", available: true},{time: "11:30 AM", available: true},
                    {time:"12:00 PM", available: true},{time: "12:30 PM", available: true},
                    {time:"1:00 PM", available: true},{time: "1:30 PM", available: true},
                    {time:"2:00 PM", available: true},{time: "2:30 PM", available: true},
                    {time:"3:00 PM", available: true},{time: "3:30 PM", available: true},
                    {time:"4:00 PM", available: true},{time: "4:30 PM", available: true},
                    {time:"5:00 PM", available: true},{time: "5:30 PM", available: true},
                ]
                 


function Form(){
    const [step, setStep] = useState(1)

    const [serviceId, setServiceId] = useState<string>("")
    const[date, setDate] = useState<Date | undefined>(undefined);

    const[updoaded, setUploaded] = useState<string>("successful");
    const[slotTime, setSlotTime] = useState(slotsTime)

    const{ slot, setSlot} = useContext(slotContext)

    const{token, setToken} = useContext(tokenContext)

    const { servicesList} = useServices();

const checked = useRef(false);


    const addMinutes = (time: string, mins: number) => {
  const [hm, period] = time.split(" ");
  let [h, m] = hm.split(":").map(Number);
  if (period === "PM" && h !== 12) h += 12;
  if (period === "AM" && h === 12) h = 0;
  const total = h * 60 + m + mins;
  const nh = Math.floor(total / 60) % 24;
  const nm = total % 60;
  const p = nh >= 12 ? "PM" : "AM";
  const h12 = nh % 12 === 0 ? 12 : nh % 12;
  return `${h12}:${String(nm).padStart(2, "0")} ${p}`;
};

const toMinutes = (time: string) => {
  const [hm, period] = time.split(" ");
  let [h, m] = hm.split(":").map(Number);
  if (period === "PM" && h !== 12) h += 12;
  if (period === "AM" && h === 12) h = 0;
  return h * 60 + m;
};

    function addSlot(t: {time: string, available: boolean}) {
      if (!t.available) return;

        setSlot(prev => ({
          ...prev,
          startTime: t.time,
          endTime: addMinutes(t.time, slot.duration),
        }));
    }

    function handleSlotChange(e : React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>){
        setSlot({...slot, [e.target.name]: e.target.value})
    }
    
    async function uploadSlot(slotData : any){
            try {
                const response = await fetch(`${import.meta.env.VITE_API__URL}/slot/add`, {
                    method: 'POST',
                    headers: { 'content-type': 'application/json' },
                    body: JSON.stringify(slotData),
                });
    
                const data = await response.json();
                console.log(data)
    
                if (!response.ok) {
                    throw new Error(data.message || 'Request failed');
                    setUploaded("failed")
                }
    
                toast.success(data.message || 'User added!');
                setUploaded("successful")
                } 
            catch (error) {
                toast.error(error instanceof Error ? error.message : 'Something went wrong');
                setUploaded("failed")
                }
    }
    async function handlePay() {
  const res = await fetch(`${import.meta.env.VITE_API__URL}/slot/create-checkout-session`, {
    method: "POST",
    headers: {
        "content-Type": "application/json"
    },
    body: JSON.stringify({id: serviceId
    })
  });
  const data = await res.json();
  sessionStorage.setItem("booking", JSON.stringify(slot));
  window.location.href = data.url; // go to Stripe
}
    async function getStatus(sessionId: string) {
  const res = await fetch(
    `${import.meta.env.VITE_API__URL}/slot/session-status?session_id=${sessionId}`
  );
  const data = await res.json();

  const saved = JSON.parse(sessionStorage.getItem("booking") || "{}");
  const full = {...saved, paymentStatus: data.status};

  console.log(full)
  setSlot(full)
  setUploaded(data.status === "paid" ? "successful" : "failed");

  if(data.status === "paid"){
    uploadSlot(full)
    sessionStorage.removeItem("booking")
  }
}
    async function getSlot(date: string | undefined){
        try {
                    const response = await fetch(`${import.meta.env.VITE_API__URL}/user/allBookings/date`,{
                        method: 'POST',
                         headers: { 
                        'authorization': `Bearer ${token}`,
                        'content-type': 'application/json' },
                        body: JSON.stringify({date})
                    });
        
                    const data = await response.json();

                    setSlotTime(
                    slotsTime.map((st) => {
                        const start = toMinutes(st.time);
                        const end = start + 30;

                        const taken = data.data.some(
                        (b: any) => start < toMinutes(b.endTime) && end > toMinutes(b.startTime)
                        );

                        return { ...st, available: !taken };
                    })
                    );
                }
                catch(error){
                    console.log(error)
                }

    }
   

useEffect(() => {
  if (checked.current) return;
  checked.current = true;

  const params = new URLSearchParams(window.location.search);
  const sessionId = params.get("session_id");

  if (params.get("canceled")) setUploaded("failed");
  else if (sessionId) getStatus(sessionId);
}, []);

useEffect(() =>{

    const found = servicesList.find((s) => s.name === slot.service);
    setServiceId(found?._id ?? "");

},[slot.service])


    useEffect(() =>{
        const formatted = date? format(date, "yyyy-MM-dd") : undefined;
        getSlot(formatted)
       setSlot(prev => ({...prev, date: formatted ?? ""}))
    }, [date])

    useEffect(() =>{
      if(slot?.service !== ""){
        setStep(2)
      }else{
        return;
      }
    },[])

    function checkSlot(){
        if(slot?.service !== ""){
        setStep(2)
      }else{
        return;
      }
    }

    useEffect(() =>{
       checkSlot
    }, [slot])

    return(
        <div className="flex flex-col gap-8 bg-[var(--bg-secondary)] min-h-[100vh] relative">
        {updoaded === "failed" && <div 
         style={{backgroundImage: `url(${notificationPage})`}}
        className="absolute flex justify-center items-center bg-center bg-cover bg-no-repeat inset-0 z-1">
            <div className="flex flex-col items-center bg-white shadow-xlv rounded-[8px] p-8 gap-4">
                <div className="bg-red-400/40 p-2 rounded-full flex justify-center items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="red" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x preview-icon"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                </div>
                <p className="font-bold text-2xl">Appointment Failed!</p>
                <div className="flex flex-col items-center"><a>Something went wrong while booking your appointment.</a>
                <a>Please try again later.</a></div>
                <div className="bg-red-400/40 flex w-full rounded-[8px] p-4 gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="red" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-triangle-exclamation-point preview-icon"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
                    <a className="text-red-900">If the problem continues, feel free to contact us,</a>
                </div>
                <div className="flex justify-between gap-4">
                    <div className="flex justify-center items-center gap-2 bg-purple-800 text-white py-2 px-4 rounded-[4px]" onClick={() => setUploaded("")}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-rotate-cw preview-icon"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>
                        <a>Try again</a>
                    </div>
                    <div className="flex justify-center items-center gap-2 border py-2 px-4 rounded-[4px]">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-house preview-icon"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
                        <a>Go to Home</a>
                    </div>
                </div>
            </div>
            </div>}
        {updoaded === "successful" && <div 
         style={{backgroundImage: `url(${notificationPage})`}}
        className="absolute flex justify-center items-center bg-center bg-cover bg-no-repeat inset-0 z-1">
        <div className="flex flex-col items-center bg-white shadow-xlv rounded-[8px] p-8 gap-4">
                <div className="bg-green-400 p-2 rounded-full flex justify-center items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check preview-icon"><path d="M20 6 9 17l-5-5"/></svg>
                </div>
                <p className="font-bold text-2xl">Appointment Confirmed!</p>
                <div className="flex flex-col items-center"><a>Your booking has been successful confirmed.</a>
                <a>We look forword to seeing you.</a></div>
                <div className="bg-green-400/20 flex gap-4 w-full rounded-[8px] p-8 gap-2">
                    <div className="flex flex-col gap-4">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-calendar preview-icon"><path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock-9 preview-icon"><circle cx="12" cy="12" r="10"/><path d="M12 6v6H8"/></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-scissors preview-icon"><circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user preview-icon"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    </div>
                    <div className="flex flex-col gap-4">
                        <a>Date</a>
                        <a>Time</a>
                        <a>Service</a>
                        <a>Staff</a>
                    </div>
                    <div className="flex flex-col gap-4">
                        <a>{slot.date}</a>
                        <a>{slot.startTime}</a>
                        <a>{slot.service}</a>   
                        <a>{slot.staff}</a>
                    </div>
                </div>
                <div className="flex justify-between gap-4">
                    <div className="flex justify-center items-center gap-2 bg-purple-800 text-white py-2 px-4 rounded-[4px]" onClick={() => setUploaded("")}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-rotate-cw preview-icon"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>
                        <a>View Appointment</a>
                    </div>
                    <Link to="/">
                    <div className="flex justify-center items-center gap-2 border py-2 px-4 rounded-[4px]" onClick={() =>{
                        setSlot({
                customer: "",
                service: "",
                duration: 0,
                staff: "",
                date: "",
                startTime: "",
                endTime: "",
                price: 0,
                status: "pending",
                notes: "",
                paymentStatus: "unpaid"
                })
                    }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-house preview-icon"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
                        <a>Go to Home</a>
                    </div>
                    </Link>
                </div>
            </div></div>}
        {updoaded === "loading" && <div 
        className="absolute flex justify-center items-center bg-center bg-cover bg-no-repeat inset-0 z-1">
            <div>

            </div>

        </div>}
        <div className="flex justify-center items-start gap-4 p-4 px-10 pt-24 lg:px-100">
            {[
                {step: 1,
                name: "Services"},
                {step: 2,
                name: "Staff"},
                {step: 3,
                name: "Date"},
                {step: 4,
                name: "Time"},
                {step: 5,
                name: "Details"},].map((n) => (
                <div
                key={n.step}
                onClick={() => setStep(n.step)}
                className="flex flex-col flex-1 items-center transition-all duration-1000 ease-in-out">
                <div className={`rounded-full text-white flex flex-col items-center py-2 px-4 cursor:pointer hover:bg-[var(--primary-hover)]
                ${step >= n.step ? "bg-[var(--primary-hover)]" : "bg-gray-400"}`}>
                    {n.step}
                </div>
                <a>{n.name}</a>
                <hr className={`${step > n.step ? " bg-[var(--primary)]" : "bg-transparent"} w-full h-1 border-0 transition-all duration-300 ease-in-out`} /> 
                </div>
            ))}
        </div>
        {step === 1 &&
            <>
        <ServiceList />
        <div className="flex justify-between w-full px-4 lg:px-8">
                <div className="flex items-center justify-center border p-2 rounded-[12px] hover:bg-gray-400">
                    <a>Back</a>
                </div>
                <div className="flex items-center justify-center bg-[var(--primary)] text-white p-2 rounded-[12px] hover:bg-[var(--primary-hover)]"
                onClick={() => setStep(2)}>
                    <a>Next Step</a>
                </div>
            </div>
            </>}
        {step === 2 &&
        <>
        <StaffList />
        <div className="flex justify-between w-full px-4 lg:px-8">
                <div onClick={() => setStep(1)} className="flex items-center justify-center border p-2 rounded-[12px] hover:bg-gray-400">
                    <a>Back</a>
                </div>
                <div className="flex items-center justify-center bg-[var(--primary)] text-white p-2 rounded-[12px] hover:bg-[var(--primary-hover)]"
                onClick={() => setStep(3)}>
                    <a>Next Step</a>
                </div>
            </div>
            </>}
        {step === 3 && <div className="flex flex-col items-center p-2">
            <div className="text-center">
                <p className="font-bold text-4xl">Select Date</p>
                <a>Select preferred date</a>
            </div>
            <div className="relative w-full z-0 lg:w-[500px]">
            <DayPicker
            mode="single"
            selected={date}
            onSelect={setDate}
            disabled={{before: new Date()}}
            classNames={{
        months: "flex w-full lg:w-[500px]",
        month: "w-full space-y-5",

        month_caption:
          "relative flex h-5 items-center justify-start",

        caption_label:
          "text-lg font-semibold text-[hsl(20,8%,13%)]",

        nav: "absolute right-0 top-0 flex items-center gap-2 z-1",

        button_previous:
          "flex h-8 w-8 items-center justify-center rounded-full border border-[hsl(30,25%,77%)] bg-[hsl(35,45%,87%)] hover:bg-[hsl(37,65%,85%)] transition",

        button_next:
          "flex h-8 w-8 items-center justify-center rounded-full border border-[hsl(30,25%,87%)] bg-[hsl(35,45%,97%)] hover:bg-[hsl(37,65%,85%)] transition",

        month_grid: "w-full border-collapse",

        weekdays: "flex justify-between",

        weekday:
          "w-10 text-center text-xs font-semibold text-[hsl(25,8%,40%)]",

        week: "mt-2 flex w-full justify-between",

        day: "flex h-11 w-10 items-center justify-center",

        day_button:
          "h-9 w-9 rounded-full text-sm text-[hsl(20,8%,13%)] transition hover:bg-[hsl(37,65%,75%)]",

        selected:
          "[&>button]:bg-[hsl(34,58%,52%)] [&>button]:text-white [&>button]:font-semibold",

        today:
          "not-[.rdp-selected]:[&>button]:border not-[.rdp-selected]:[&>button]:border-[hsl(34,58%,52%)]",

        disabled:
          "[&>button]:cursor-not-allowed [&>button]:text-[hsl(1,0%,40%)] [&>button]:line-through",

        outside:
          "[&>button]:text-gray-300",
      }} />
      </div>
             <div className="flex justify-between w-full lg:w-[500px]">
                <div onClick={() => setStep(2)} className="flex items-center justify-center border p-2 rounded-[12px] hover:bg-gray-400">
                    <a>Back</a>
                </div>
                <div className="flex items-center justify-center bg-[var(--primary)] text-white p-2 rounded-[12px] hover:bg-[var(--primary-hover)]"
                onClick={() => setStep(4)}>
                    <a>Next Step</a>
                </div>
            </div>
            </div>}
        {step === 4 && <div className="flex flex-col items-center gap-4 p-2">
            <div className="text-center">
                <p className="font-bold text-4xl">Select Date</p>
                <a>Available Slot for Nov 18, 2027</a>
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(50px,100px))] items-center justify-between gap-4 w-full lg:w-[500px] p-4">
                {slotTime.map((t) => {
  return (
    <div
      key={t.time}
      onClick={() => {
        addSlot(t)
      }}
      className={`flex justify-center border shadow-xl rounded-[8px] transition-all duration-300 ease-in-out
        ${!t.available
          ? "bg-red-300 cursor-not-allowed"
          :t.time >= slot.startTime && t.time < slot.endTime
          ? "bg-[var(--primary)] text-white cursor-pointer"
          : "bg-blue-200 hover:text-white hover:bg-[var(--primary-hover)] cursor-pointer"}`}
    >
      {t.time}
    </div>
  );
})}
            </div>
            <div className="flex justify-between w-full lg:w-[500px]">
                <div onClick={() => setStep(3)} className="flex items-center justify-center border p-2 rounded-[12px] hover:bg-gray-400">
                    <a>Back</a>
                </div>
                <div className="flex items-center justify-center bg-[var(--primary)] text-white p-2 rounded-[12px] hover:bg-[var(--primary-hover)]"
                onClick={() => setStep(5)}>
                    <a>Next Step</a>
                </div>
            </div>
            </div>}
        {step === 5 && <form className="flex flex-col items-center gap-4 p-2">
            <div className="text-center">
                <p className="font-bold text-4xl">Your Details</p>
                <a>Please provide your information</a>
            </div>
            <div className="w-full lg:w-[500px]">
                <div>
                    <a>Full Name</a>
                    <div className="border p-2 rounded-[8px]">
                        <input className="outline-none w-full" placeholder="Enter your name" name="customer" onChange={(e) => handleSlotChange(e)} />
                    </div>
                </div>
                <div>
                    <a>Email Address</a>
                    <div className="border p-2 rounded-[8px]">
                        <input className="outline-none w-full" placeholder="you@example.com" />
                    </div>
                </div>
                <div>
                    <a>Phone</a>
                    <div className="border p-2 rounded-[8px]">
                        <input className="outline-none w-full" placeholder="+91" />
                    </div>
                </div>
                <div>
                    <a>Notes(optional)</a>
                    <div className="border p-2 rounded-[8px]">
                        <textarea className="outline-none w-full" placeholder="Any special request" name="notes" onChange={(e) => handleSlotChange(e)} />
                    </div>
                </div>
            </div>
            <div className="flex justify-between w-full lg:w-[500px]">
                <div onClick={() => setStep(4)} className="flex items-center justify-center border p-2 rounded-[12px] hover:bg-gray-400">
                    <a>Back</a>
                </div>
                <div onClick={handlePay} className="flex items-center justify-center bg-[var(--primary)] text-white p-2 rounded-[12px] hover:bg-[var(--primary-hover)]">
                    <a>Pay Now</a>
                </div>
            </div>
            </form>}
        
        </div>
    )
}

export default Form;