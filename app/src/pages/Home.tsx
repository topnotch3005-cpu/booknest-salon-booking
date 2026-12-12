import PageHeader from "../components/pageHeader";
import HomeContext1 from "../components/homeContext1";

import headerbackground1 from "../assets/header-background-1.jpeg"
import ServiceList from "../components/servicesList";
import { Link } from "react-router-dom";

function Home(){
    return(
        <div className="flex flex-col gap-8 bg-[var(--bg-secondary)] min-h-[100vh] w-full">
            <section 
            style={{backgroundImage: `url(${headerbackground1})`}}
            className="flex flex-col bg-center bg-cover bg-no-repeat items-start gap-4 p-4 pt-24">
                <PageHeader smallHeading="Premium Salon Experience" heading="Look Good, Feel Amazing"
                about="Expert care, modern style and a relaxing experience - all in one place." />
                <div className="flex items-center gap-2 bg-[var(--primary)] text-[var(--bg-primary)] rounded-4xl px-4 py-2 hover:bg-[var(--primary-hover)] cursor-pointer
                 transition-all duration-300 ease-in-out">
                <Link to="/form">Book Appointment</Link>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right preview-icon"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </div>
            </section>
            <section className="hidden lg:flex">
                <HomeContext1 heading="Expert Stylists" para="Professional Team" icon ={<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#cc8e3e" stroke-width="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-toothbrush preview-icon"><path d="M15 11c-2 2-4 2-6 4l-7 7"/><path d="m22 4-7.414 7.414-2-2A2 2 0 0114 6c0-.512.196-1.024.586-1.414A2 2 0 0116 4a2 2 0 013.262-1.552l2.152 2.138"/></svg>}/>
                <HomeContext1 heading="Premium Care" para="Top-quality products" icon={<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#cc8e3e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-calendar-days preview-icon"><path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 17h.01"/><path d="M12 17h.01"/><path d="M16 17h.01"/></svg>} />
                <HomeContext1 heading="Relaxing Atmosphere" para="Your comfort comes first" icon={<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#cc8e3e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check preview-icon"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>} />
                <HomeContext1 heading="5+ Rating" para="Loved by clients" icon={<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#cc8e3e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-headset preview-icon"><path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"/><path d="M21 16v2a4 4 0 0 1-4 4h-5"/></svg>} />
            </section>
            <ServiceList />
        </div>
    )
}

export default Home;