import { NavLink } from "react-router-dom";

function Footer(){

    return(
        <section className="bg-black text-[var(--bg-primary)] flex flex-col items-center py-4 px-4 mt-auto gap-8 lg:gap-0 lg:items-start lg:flex-row lg:items-center">
         <article className="flex flex-col flex-1 items-center justify-center">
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
        font-size="32"
        font-weight="bold"
        fill="#211D1A">
    Book<tspan fill="#C99042">Nest</tspan>
  </text>

</svg>
        <a>Your beauty, our priority</a>
         </article>
         <div className="flex gap-2 justify-between w-full lg:hidden">
            <article className="flex-1 flex flex-col gap-2">
            <p className="font-bold">Quick Links</p>
            <div className="flex flex-col flex-1 justify-center gap-2">
            <NavLink to="/"><article><a className="transition-all duration-300 ease-in-out">Home</a></article></NavLink>
            <NavLink to="/Services"> <article><a className="transition-all duration-300 ease-in-out">Services</a>
            </article></NavLink>
            <NavLink to="/About"> <article><a className="transition-all duration-300 ease-in-out">About</a>
            </article></NavLink>
            <NavLink to="/Contact"> <article><a className="transition-all duration-300 ease-in-out">Contact</a>
            </article></NavLink>
            </div>
         </article>
         <article className="flex-1 flex flex-col gap-2">
            <p className="font-bold">Contact Us</p>
            <div className="flex flex-1 flex-col gap-2">
            <div className="flex flex-1 items-center gap-2">
            <div className="flex justify-center items-center p-2 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="white" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone preview-icon"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/></svg>
            </div>
            <div>
                <p className="text-md">+91 91991 01301</p>
            </div>
            </div>
            <div className="flex flex-1 items-center gap-2">
            <div className="flex justify-center items-center p-2 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail preview-icon"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>
            </div>
            <div>
                <p className="text-md">hello@smileCare@gmail.com</p>
            </div>
            </div>     
             <div className="flex flex-1 items-center gap-2">
            <div className="flex justify-center items-center p-2 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="white" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin preview-icon"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>
            </div>
            <div>
                <p className="text-md">123 Dental Care Lane,</p>
                <a>New Delhi,India - 11001</a>
            </div>
            </div>  
        </div>
        </article>
         </div>
         <div className="flex gap-2 justify-center w-full lg:hidden">
            <a>@ 2024 BookNest. All rights reserved.</a>
         </div>

         <article className="hidden flex-1 lg:flex flex-col gap-4">
            <p className="font-bold">Quick Links</p>
            <div className="flex flex-col flex-1 justify-center gap-2">
            <NavLink to="/"><article><a className="transition-all duration-300 ease-in-out">Home</a></article></NavLink>
            <NavLink to="/Services"> <article><a className="transition-all duration-300 ease-in-out">Services</a>
            </article></NavLink>
            <NavLink to="/About"> <article><a className="transition-all duration-300 ease-in-out">About</a>
            </article></NavLink>
            <NavLink to="/Contact"> <article><a className="transition-all duration-300 ease-in-out">Contact</a>
            </article></NavLink>
            </div>
         </article>
         <article className="hidden flex-1 lg:flex flex-col gap-4">
            <p className="font-bold">Contact Us</p>
            <div className="flex flex-1 flex-col gap-2">
            <div className="flex flex-1 items-center gap-2">
            <div className="flex justify-center items-center p-2 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="white" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone preview-icon"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/></svg>
            </div>
            <div>
                <p className="text-md">+91 91991 01301</p>
            </div>
            </div>
            <div className="flex flex-1 items-center gap-2">
            <div className="flex justify-center items-center p-2 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail preview-icon"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>
            </div>
            <div>
                <p className="text-md">hello@smileCare@gmail.com</p>
            </div>
            </div>     
             <div className="flex flex-1 items-center gap-2">
            <div className="flex justify-center items-center p-2 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="white" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin preview-icon"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>
            </div>
            <div>
                <p className="text-md">123 Dental Care Lane,</p>
                <a>New Delhi,India - 11001</a>
            </div>
            </div>  
        </div>
        </article>
         <article className="hidden flex-1 lg:flex flex-col gap-4">
            <p className="font-bold">Working Hours</p>
            <div className="flex flex-1 items-center gap-2">
                <div className="flex items-center justify-center">
                 <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#cc8e3e" stroke-width="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-toothbrush preview-icon"><path d="M15 11c-2 2-4 2-6 4l-7 7"/><path d="m22 4-7.414 7.414-2-2A2 2 0 0114 6c0-.512.196-1.024.586-1.414A2 2 0 0116 4a2 2 0 013.262-1.552l2.152 2.138"/></svg>
                </div>
                <div className="flex flex-col items-start">
                    <a>Mon-Sat 9:00AM - 9:00PM</a>
                    <a>Sunday 10:00AM - 4:00PM</a>
                </div>
            </div>
            <div>
                <p>Stay Updated</p>
                <div className="flex items-center bg-gray-100/8 justify-between rounded-[8px]">
                    <input placeholder="Your email address" className="px-2" />
                    <div className="bg-[var(--primary)] p-2 rounded-[12px]">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right preview-icon"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                    </div>
                </div>
            </div>
         </article>
        </section>
    )
}

export default Footer;