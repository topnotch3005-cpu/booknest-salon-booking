import PageHeader from "../components/pageHeader";

import headerbackground2 from "../assets/header-background-2.jpeg"
import aboutContentPage from "../assets/aboutContentPage.jpeg"
import StaffList from "../components/staffList";

function About(){
    return(
        <div className="flex flex-col gap-8">
            <section 
            style={{backgroundImage: `url(${headerbackground2})`}}
            className="flex flex-col items-start gap-4 p-4 bg-center bg-cover bg-no-repeat pt-24">
                <PageHeader smallHeading="About Us" heading="About BookNest" 
                about="A premium slon dedicated to bringing out your natural beauty and confidence" />
            </section>
            <section className="flex flex-col lg:flex-row p-4 gap-4">
                <article className="bg-sky-100 flex-1 bg-center bg-cover bg-no-repeat"
                style={{backgroundImage: `url(${aboutContentPage})`}}>
                </article>
                <article className="flex flex-1 flex-col gap-4 p-4">
                    <div className="flex flex-col gap-2">
                    <p className="font-bold text-xl">Our Story</p>
                    <a>BookNest was founded with a simple vision - to create a beauty destination where you can 
                        relax, refresh and feel amazing. With a team of expert stylists and premium products, we're 
                        committed to delivering the best salon experience for every client 
                    </a>
                    </div>
                    <div className="flex flex-1 gap-2">
                    <div className="flex flex-1 items-center gap-2">
                        <div>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="hsl(32, 62%, 43%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-gem preview-icon"><path d="M10.5 3 8 9l4 13 4-13-2.5-6"/><path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"/><path d="M2 9h20"/></svg>
                        </div>
                        <div>
                            <p className="font-bold">5+</p>
                            <a>Years Experience</a>
                        </div>
                    </div>
                      <div className="flex flex-1 items-center gap-2">
                        <div>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="hsl(32, 62%, 43%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart preview-icon"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/></svg>
                        </div>
                        <div>
                            <p className="font-bold">10k+</p>
                            <a>Happy Clients</a>
                        </div>
                    </div>
                      <div className="flex flex-1 items-center gap-2">
                        <div>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="hsl(32, 62%, 43%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-leaf preview-icon"><path d="M11 20a10 10 0 0010-10 25.9 25.9 0 00-1.04-7.281 1 1 0 00-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0011 20"/><path d="M2 21a5 5 0 012.911-4.544C7.613 15.212 8.351 15.24 11 13"/></svg>
                        </div>
                        <div>
                            <p className="font-bold">50+</p>
                            <a>Expert Stylists</a>
                        </div>
                    </div>
                    </div>
                </article>
                <article className="p-4 bg-[#d19147] rounded-[12px] flex flex-1 flex-col gap-4">
                    <p className="font-bold text-xl">Our Values</p>
                    <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                        <div>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="hsl(32, 62%, 43%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-gem preview-icon"><path d="M10.5 3 8 9l4 13 4-13-2.5-6"/><path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"/><path d="M2 9h20"/></svg>
                        </div>
                        <div>
                            <p className="font-bold">Qaulity Service</p>
                            <a>Always our priority</a>
                        </div>
                    </div>
                      <div className="flex items-center gap-2">
                        <div>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="hsl(32, 62%, 43%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart preview-icon"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/></svg>
                        </div>
                        <div>
                            <p className="font-bold">Client Satisfaction</p>
                            <a>Your happiness matters</a>
                        </div>
                    </div>
                      <div className="flex items-center gap-2">
                        <div>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="hsl(32, 62%, 43%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-leaf preview-icon"><path d="M11 20a10 10 0 0010-10 25.9 25.9 0 00-1.04-7.281 1 1 0 00-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0011 20"/><path d="M2 21a5 5 0 012.911-4.544C7.613 15.212 8.351 15.24 11 13"/></svg>
                        </div>
                        <div>
                            <p className="font-bold">Self Care</p>
                            <a>Because you deserve it</a>
                        </div>
                    </div>
                    </div>
                </article>
            </section>
            <section>
                <article>
                    <StaffList />
                </article>
                <article>
                    
                </article>
            </section>
        </div>
    )
}

export default About;