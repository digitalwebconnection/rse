
import { useState } from 'react';



interface DropdownSectionProps {
    title: string;
    children: React.ReactNode;
}

const DropdownSection = ({ title, children }: DropdownSectionProps) => {
    const [open, setOpen] = useState(false);
    return (
        <div className="relative w-full p-4 mt-6 shadow-lg">
            <button
                className="flex items-center w-full gap-6 px-4 py-4 text-2xl font-semibold text-left bg-white cursor-pointer"
                onClick={() => setOpen(!open)}
            >
                <img
                    src="https://cdn-icons-png.flaticon.com/256/869/869869.png"
                    alt="Section Icon"
                    className="w-[45px] -mt-2 mr-6"
                />
                {title}
            </button>
            {open && (
                <div className="p-6 mt-4 text-lg leading-relaxed bg-gray-200">{children}</div>
            )}
        </div>
    );
};
const SolarInsights = () => {
    return (
        <>
            <section className="w-full mb-12">
                <div
                    className="relative h-[400px] bg-cover bg-center flex items-center justify-center"
                    style={{ backgroundImage: `url("https://images.pexels.com/photos/356036/pexels-photo-356036.jpeg")` }}
                >
                    <div className="absolute inset-0 bg-black opacity-60"></div>
                    <h2 className="relative flex items-center gap-3 text-4xl font-bold text-white md:text-5xl">
                         
                        Solar Insights
                    </h2>
                </div>
            </section>
            <div className="space-y-12  pb-12 mb-12">


                <div className="w-[90%] max-w-[1200px] mx-auto space-y-6">
                    <DropdownSection title="Contact Us">
                        <p>
                            Contact us to get started by calling <strong>+91 702 121 3467</strong> or by requesting a quote. We listen to your needs,
                            goals, and budget and design a system that eliminates your electric bill while keeping your wallet fat.
                            Our Rising Sun Electric energy consultants even go the extra mile to discuss the energy efficiency products
                            we offer so you can save even more. We represent the industry’s top-rated manufacturers so you can make
                            your best-informed decision.
                        </p>
                        <br />
                        <p>
                            Visit us at any of our sites and <strong>"test" before you "invest."</strong> Explore panels from REC, Vikram Solar,
                            Adani Solar, Jinko Solar, Trina Solar, and Panasonic, mounted on actual roofs.
                        </p>
                    </DropdownSection>

                    <DropdownSection title="Site Survey">
                        <p>We begin by collecting your historical electric usage to correctly size your solar system. A sophisticated site
                            survey is conducted where:</p>
                        <ul className="pl-6 mt-2 list-disc">
                            <li>We measure your roof and the available sunlight that strikes it.</li>
                            <li>We inspect your electrical system for solar compatibility in its existing state.</li>
                            <li>We verify the structural integrity of your roof to support the weight of the system.</li>
                            <li>This process validates our 25-year production guarantee & workmanship warranty.</li>
                        </ul>
                        <br />
                        <p>Many competitors skip site surveys, relying solely on satellite imaging. We believe in doing it right.</p>
                    </DropdownSection>

                    <DropdownSection title="Review Your Options">
                        <p>Your Rising Sun Electric energy consultant will present an optimal system design along with several options
                            for system equipment in a range of sizes. Pick your favorite option and we’ll provide a detailed financial
                            proposal that maximizes savings and Return on Investment.</p>
                    </DropdownSection>

                    <DropdownSection title="Design & Permitting">
                        <p>Our solar engineers prepare an AUTO CAD or blueprint design for your project. Each customer is assigned a
                            Rising Sun Electric project coordinator to keep you updated. Communication is key, and we’re always here
                            to answer your questions.</p>
                        <br />
                        <img
                            src="https://static.wixstatic.com/media/af9727_32cfaad2b7294c5ea449dd093a977eb0~mv2.jpg/v1/fill/w_745,h_416,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/af9727_32cfaad2b7294c5ea449dd093a977eb0~mv2.jpg"
                            alt="Design Sample 1"
                            className="my-4"
                        />
                        <img
                            src="https://static.wixstatic.com/media/af9727_2a382c1c888940b6855231a6273195ce~mv2.jpg/v1/crop/x_0,y_50,w_1165,h_1543/fill/w_701,h_930,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/WEBSITE%20INSTLLATION_edited.jpg"
                            alt="Design Sample 2"
                            className="my-4"
                        />
                    </DropdownSection>

                    <DropdownSection title="Construction & Final Steps">
                        <p>
                            100% In-House Labor. Our crews handle installation of solar panels, inverters, racking, roof penetrations,
                            waterproofing, and all electrical work. We back everything with our 25-year production guarantee and
                            workmanship warranty. We also coordinate final inspections, utility interconnection, and Net Metering setup.
                        </p>
                        <br />
                        <p>
                            Start producing your own power and reduce your carbon footprint with full confidence in our support for the
                            life of the system.
                        </p>
                    </DropdownSection>
                </div>
            </div>
        </>
    )
}

export default SolarInsights
