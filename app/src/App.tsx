import { Routes,Route } from "react-router-dom"

import Header from "./components/header"
import Footer from "./components/footer"

import Home from "./pages/Home"
import Services from "./pages/Services"
import Contact from "./pages/Contact"
import About from "./pages/About"
import Form from "./pages/Form"
import Login from "./pages/logn"
import Appointment from "./pages/Appointment"

import AdminNav from "./adminComponents.tsx/adminNav"

import DashBoard from "./adminPages/dashboard"
import ServicesPage from "./adminPages/servicesPage"
import StuffPage from "./adminPages/stuffPage"
import CustomersPage from "./adminPages/customersPage"
import AppointmentPage from "./adminPages/appointmentPage"
import SettingPage from "./adminPages/settingPage"

import StaffProfile from "./staffPage/staffProfile"

import { ToastContainer} from "react-toastify"
import 'react-toastify/dist/ReactToastify.css';
import { createContext, useState, type Dispatch, type SetStateAction } from "react"

interface Slot{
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

interface slotContextType {
  slot: Slot,
  setSlot: Dispatch<SetStateAction<Slot>>
}

export const roleContext = createContext<{
  role: string,
  setRole: (r: string) => void;
}>({role: "user", setRole: () => {}});

export const tokenContext = createContext<{
  token: string,
  setToken: (r: string) => void;
}>({token: "user", setToken: () => {}});

export const slotContext = createContext<slotContextType>({
  slot: {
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
    paymentStatus: "unpaid",
},
  setSlot: () => {},
})

function App() {
  const [role, setRole] = useState<string>(localStorage.getItem('role') || "user")
  const[token, setToken] = useState<string>(localStorage.getItem('token') || "")
  const [slot, setSlot] = useState<Slot>({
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
    paymentStatus: "unpaid",
})

  return (
    <>
    <roleContext.Provider value={{role, setRole}}>
      <tokenContext.Provider value={{token, setToken}}>
      <slotContext.Provider value={{slot, setSlot}}>

    {role === "user" && <main className="relative flex flex-col gap-4">
      <Header />
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/Services" element={<Services />}/>
        <Route path="/Contact" element={<Contact />}/>
        <Route path="/About" element={<About />}/>
        <Route path="/Form" element={<Form />} />
        <Route path="/sign" element={<Login />} />
        <Route path="/appointment" element={<Appointment />} />
      </Routes>
      <Footer />
    </main>}
    {role === "admin" && <main className="relative flex gap-2 w-full h-[100vh] overflow-hidden">
      <AdminNav />
      <Routes>
        <Route path="/" element={<DashBoard />}/>
        <Route path="/servicesPage" element={<ServicesPage />}/>
        <Route path="/stuffPage" element={<StuffPage />} />
        <Route path="/customerPage" element={<CustomersPage />} />
        <Route path="/appointmentPage" element={<AppointmentPage />} />
        <Route path="/settingPage" element={<SettingPage />} />
      </Routes>
    </main>}
    {role === "staff" && <main className="relative flex gap-2 w-full">
      <Routes>
        <Route path="/" element={<StaffProfile />}/>
      </Routes>
    </main>}
     {role === "" && <main className="relative flex gap-2 w-full">
      <Routes>
        <Route path="/" element={<Login />}/>
      </Routes>
    </main>}
    <ToastContainer />
    </slotContext.Provider>
    </tokenContext.Provider>
    </roleContext.Provider>
    </>
  )
}

export default App
