import whychhos from "../../assets/17.jpg";
import whychhosq from "../../assets/16.jpg";
import section3 from "../../assets/19.jpg";
import section4 from "../../assets/20.jpg";
import section5 from "../../assets/21.jpg";
import section6 from "../../assets/22.jpg";
import section71 from "../../assets/23.jpg";
import section72 from "../../assets/24.jpg";

const WhyRisingsun = () => {
    return (
        <>

            <section className="w-full">
                {/* Hero Section with Background */}
                <div
                    className="relative h-[400px] bg-cover bg-center flex items-center justify-center"
                    style={{ backgroundImage: `url(${whychhosq})` }}//image
                >
                    <div className="absolute inset-0 bg-black opacity-60"></div>
                    <h2 className="relative flex items-center gap-3 text-4xl font-bold text-white md:text-5xl">

                        Why Rising Sun Electric
                    </h2>
                </div>


                {/* ----------------------------------------------------Section-1 ---------------------*/}


                {/* Why Choose Us Content */}
                <div className="px-4 py-12 mx-auto max-w-7xl md:px-0">
                    <h3 className="mb-6 text-3xl font-bold md:text-4xl">
                        <span className="text-black">Why </span>
                        <span className="text-orange-500">Choose Us?</span>
                    </h3>

                    <p className="mb-4 text-lg text-gray-800 md:text-xl">
                        At Rising Sun Electric, we help you take control of your energy future instead of just installing solar systems. With our years of experience in Rooftop Solar solutions, we provide advanced technology and practical knowledge. We are passionate about building a cleaner world. Let us help you move confidently to clean, reliable, and independent energy.
                    </p>


                </div>
            </section>



            {/* ----------------------------------------------------Section-2 ---------------------*/}

            <section className="w-full px-4 py-12 bg-white md:px-10">
                <div className="flex flex-col items-start gap-10 mx-auto max-w-7xl md:flex-row">

                    <div className="flex-1">
                        <h2 className="mb-4 text-3xl font-bold leading-snug md:text-4xl">
                            Easy Solar Installation from Start to Finish
                        </h2>

                        <p className="mb-6 text-lg text-gray-700">
                            We make your solar installation easy and worry-free. After you sign the contract, our team will take care of everything. We keep you updated at every step of the process.
                        </p>

                        <ul className="ml-5 space-y-2 text-base text-gray-800 list-disc">
                            <li>Create customized designs for your project</li>
                            <li>Get approvals from DISCOM authorities</li>
                            <li>Obtain all necessary permits</li>
                            <li>Complete the installation quickly</li>
                            <li>Handle utility connections and net metering</li>
                        </ul>

                        <p className="mt-6 text-lg text-gray-800">
                            This entire process is simple and usually takes about 4 to 6 weeks.
                        </p>
                    </div>

                    <div className="flex-1">
                        <img
                            src={whychhos}
                            alt="Solar Building View"
                            className="w-full h-auto rounded-md border-r-[6px] border-b-[6px] border-orange-500"
                        />
                    </div>
                </div>
            </section>



            <section className="w-full px-4 py-12 bg-white md:px-10">
                <div className="grid gap-8 mx-auto max-w-7xl md:grid-cols-2">
                    {/* ----------------------------------------------------Section-3 ---------------------*/}
                    {/* Image Block - Top Left */}
                    <div className="rounded-md shadow-md">
                        <img
                            src={section3}
                            alt="Monitoring Panel"
                            className="w-full h-84 border-b-4 border-orange-500 rounded-md"
                        />
                    </div>

                    {/* Text Block - Top Right */}
                    <div className="p-6 bg-white rounded-md shadow-lg">
                        <h3 className="mb-2 text-3xl font-bold ">Monitor Your Solar Panel Performance</h3>
                        <p className=" text-gray-700 text-lg">
                            Our monitoring system lets you see how well your solar panels are working at any time. You can check real-time data and get detailed insights to track energy production. This helps you spot any issues early and keeps your solar system running efficiently.
                        </p>
                    </div>
                    {/* ----------------------------------------------------Section-4 ---------------------*/}
                    {/* Text Block - Bottom Left */}
                    <div className="p-6 bg-white rounded-md shadow-lg">
                        <h3 className="mb-2 text-3xl font-bold">
                            In-House Team for Quality Work
                        </h3>
                        <p className="text-lg text-gray-700">
                            At Rising Sun Electric, our certified electricians and skilled installers handle every project. We do not use subcontractors, which allows us to control the quality, safety, and workmanship of our work. You can trust us to deliver reliable results.
                        </p>
                    </div>

                    {/* Image Block - Bottom Right */}
                    <div className="rounded-md shadow-md">
                        <img
                            src={section4}
                            alt="Solar Rooftop"
                            className="w-full h-84 border-b-4 border-orange-500 rounded-md"
                        />
                    </div>
                </div>
            </section>

            <section className="w-full px-4 py-12 bg-white md:px-10">
                <div className="grid gap-8 mx-auto max-w-7xl md:grid-cols-2">
                    {/* ----------------------------------------------------Section-5---------------------*/}
                    {/* Top Left - Image */}
                    <div className="shadow-md">
                        <img
                            src={section5}
                            alt="City Solar View"
                            className="w-full h-84 border-b-4 border-orange-500"
                        />
                    </div>

                    {/* Top Right - Text Block */}
                    <div className="p-6 bg-white rounded-md shadow-lg">
                        <h3 className="mb-2 text-3xl font-bold">Always Here to Support You</h3>
                        <p className="text-lg text-gray-700">
                            We know that good service means more than just installing a solar system. We are with you from your first meeting to the moment your system is powered on, and throughout its entire life. Our team is always ready to answer your questions, address any concerns, and give you straightforward advice. We are not just here for the installation; we want to support you for years to come and help your solar investment perform well.
                        </p>
                    </div>
                    {/* ----------------------------------------------------Section-6 ---------------------*/}
                    {/* Bottom Left - Text Block */}
                    <div className="p-6 bg-white rounded-md shadow-lg">
                        <h3 className="mb-2 text-xl font-bold">
                            Clear Advice You Can Trust
                        </h3>
                        <p className="text-base text-gray-700">
                            Choosing solar energy is a big decision, and we want you to feel confident every step of the way. Our consultants take the time to understand your specific energy needs and priorities. We provide clear and fair options tailored to your home or business, so you can make choices that work for you. At Rising Sun Electric, our goal is to help you gain energy independence while saving money.
                        </p>
                    </div>

                    {/* Bottom Right - Image */}
                    <div className="shadow-md">
                        <img
                            src={section6}
                            alt="High Rise Solar"
                            className="w-full h-84 border-b-4 border-orange-500"
                        />
                    </div>
                </div>
            </section>

            <section className="w-full px-4 py-12 bg-white md:px-10 pb-12 mb-12">
                <div className="mx-auto max-w-7xl">
                    {/* ----------------------------------------------------Section-7 ---------------------*/}
                    {/* Heading and Content */}
                    <h2 className="mb-4 text-3xl font-bold md:text-4xl">
                        Experts <span className="text-orange-500"> in High-Rise Solar</span>
                    </h2>

                    <p className="mb-6 text-lg text-gray-800">
                        Rising Sun Electric is a certified Solar Rooftop Installer by REC Solar. We specialize in solar solutions for high-rise buildings, commercial spaces, and residential complexes. Our team combines expertise with advanced technology to deliver reliable results. Here’s what makes us different:  
                    </p>

                    <ul className="mb-10 ml-6 space-y-2 text-base text-gray-800 list-disc">
                        <li>
                            <strong>Advanced Technology:</strong> We use high-performing solar panels and components that are built for long-lasting efficiency.  
                        </li>
                        <li>
                            <strong>Energy Efficiency:</strong> Our solar solutions provide quick returns on your investment and maintain strong performance over the years. 
                        </li>
                        <li>
                            <strong>Customer-Centric Service:</strong> From your first consultation and custom design to smooth installation and system activation, we focus on your convenience and satisfaction.
                        </li>
                    </ul>
                    <p className="mb-6 text-lg text-gray-800"
                    >
                        When you choose Rising Sun Electric, you choose a partner committed to providing your building with clean, reliable, and sustainable energy for the future.
                    </p>

                    {/* Image Grid */}
                    <div className="grid gap-6 md:grid-cols-2">
                        <img
                            src={section71}
                            alt="Expert Solar Panel 1"
                            className="w-full h-84 border-b-4 border-orange-500 shadow-md"
                        />
                        <img
                            src={section72}
                            alt="Expert Solar Panel 2"
                            className="w-full h-84 border-b-4 border-orange-500 shadow-md"
                        />
                    </div>
                </div>
            </section>
        </>

    )
}

export default WhyRisingsun
