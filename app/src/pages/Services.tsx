import PageHeader from "../components/pageHeader";
import ServiceList from "../components/servicesList";

import headerbackground2 from "../assets/header-background-2.jpeg"

function Services(){
    return(
        <div className="flex flex-col gap-8">
            <section 
            style={{backgroundImage: `url(${headerbackground2})`}}
            className="flex flex-col items-start gap-4 p-4 bg-center bg-cover bg-no-repeat pt-24">
                <PageHeader smallHeading="Our Services" heading="Our Services"
                about="Professional beauty and wellness services for your perfect look." />
            </section>
            <ServiceList />
        </div>
    )
}

export default Services;