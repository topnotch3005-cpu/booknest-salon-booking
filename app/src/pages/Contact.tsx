import PageHeader from "../components/pageHeader";
import ContactContext1 from "../components/contactContext1";

import headerbackground3 from "../assets/header-background-3.jpeg"
import contactContentPage from "../assets/contactContentPage.jpeg"

function Contact(){
    return(
        <div className="flex flex-col gap-8 bg-[var(--bg-primary)]">
            <section 
            style={{backgroundImage: `url(${headerbackground3})`}}
            className="flex flex-col items-start gap-8 p-4 bg-center bg-cover bg-no-repeat pt-24">
                <PageHeader smallHeading="Get in Touch" heading="Contact Us" 
                about="We'd love to hear from you! Reach out for booking, inquires or any support" />
            </section>
            <section className="flex flex-col lg:flex-row p-4 gap-8">
                <div className="flex flex-1 flex-col gap-4 p-4">
                  <ContactContext1 heading1="Phone" heading2="+91 91991 01301" para="Mon - Sat, 9AM-7PM" icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="hsl(37, 63%, 75%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone preview-icon"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/></svg>} />
                  <ContactContext1 heading1="Email" heading2="bookNest@gmail.com" para="We'll reply in 24hrs" icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="hsl(37, 63%, 75%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail preview-icon"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>} />
                  <ContactContext1 heading1="Our Location" heading2="123 Dental Care Lane," para="New Delhi,India - 11001" icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="hsl(37, 63%, 75%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin preview-icon"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>} />
                </div>
                <form className="flex flex-1 flex-col items-start 
                p-4 
                rounded-xl
                shadow gap-4">
                    <div>
                    <p className="text-xl font-bold">Send Us a Message</p>
                    <a>Fill out the form below and we'll get back to you soon</a>
                    </div>
                    <div className="flex gap-2 flex-1 items-center w-full border-1 px-1 py-2 rounded-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user preview-icon"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                        <input placeholder="Your Name..." />
                    </div>
                    <div className="flex gap-2 flex-1 items-center w-full border-1 px-1 py-2 rounded-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail preview-icon"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>
                        <input placeholder="Your Email..." />
                    </div>
                    <div className="flex gap-2 flex-1 items-center w-full border-1 px-1 py-2 rounded-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-circle-text preview-icon"><path d="M3.086 17.509a2 2 0 0 0-.094-1.167 10 10 0 1 1 4.777 4.719 2 2 0 0 0-1.099-.092l-3.413.998a1 1 0 0 1-1.236-1.168z"/><path d="M8 12h9"/><path d="M8 16h5"/><path d="M8 8h7"/></svg>
                        <textarea placeholder="Your Message..." />
                    </div>
                    <div className="flex items-center justify-center w-full bg-[var(--primary)] text-white rounded-sm p-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-send preview-icon"><path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"/><path d="M20.7 3.3 9.34 14.66"/></svg>
                        <a>Send Message</a>
                    </div>
                </form>
                <div className="flex-1 bg-center bg-cover bg-no-repeat"
                style={{backgroundImage: `url(${contactContentPage})`}}
                >

                </div>
            </section>
        </div>
    )
}

export default Contact;