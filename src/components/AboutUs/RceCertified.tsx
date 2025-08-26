import rsecertified from '../../assets/rceCertified.jpg';
const RceCertified = () => {
    return (
        <>
            <section className="w-full">
                <div
                    className="relative h-[400px] bg-cover bg-center flex items-center justify-center"
                    style={{ backgroundImage: `url("https://images.pexels.com/photos/356036/pexels-photo-356036.jpeg")` }}
                >
                    <div className="absolute inset-0 bg-black opacity-60"></div>
                    <h2 className="relative flex items-center gap-3 text-4xl font-bold text-white md:text-5xl">
                        <span className="text-5xl text-yellow-400"></span>
                        REC Certified Solar Professional
                    </h2>
                </div>
            </section>

        
            <div className="mx-auto max-w-7xl mt-10 mb-12 pb-12">
                <h1 className="text-center text-[2.4rem] md:text-[2.4rem] text-black">
                    REC Certified Solar Professional
                </h1>

                <img
                    className="w-[200px] md:w-[300px] mx-auto my-4"
                    src={rsecertified}
                    alt="Certified Solar Professional"
                />

                <p className="text-[1.1rem] md:text-[1.5rem] leading-[30px] md:leading-[38px] text-justify hyphens-auto">
                    The goal of the REC Certified Solar Professional Program is to offer installers and end users numerous benefits.
                    Not every installer can call themselves a REC Certified Solar Professional: members of the Program are carefully selected
                    to undergo a unique installer certification program. Through this, REC Our Promise that solar installers have the skills
                    and best practices necessary to install REC panels and can guarantee that you will receive a high-quality solar installation
                    in addition to high-quality REC solar panels.
                </p>

                <h4 className="text-center text-[1.5rem] md:text-[2.4rem] mt-8">
                    Why should you choose an REC Certified Solar Professional installer?
                </h4>

                <div className="mt-6">
                    <h4 className="text-[1.4rem] md:text-[1.8rem] font-semibold  mb-5">• High-quality installation and product :</h4>
                    <p className="text-[20px] md:text-[24px] mt-[-25px] text-justify hyphens-auto">
                        You can feel more confident about the standard of your installation knowing that the panel is not only of excellent quality
                        but that the installer is also highly qualified and experienced.
                    </p>

                    <h4 className="text-[1.4rem] md:text-[1.8rem] font-semibold mt-6  mb-5">• More comfort :</h4>
                    <p className="text-[20px] md:text-[24px] mt-[-25px] text-justify hyphens-auto">
                        You may rest easy knowing that REC has carefully chosen, trained, and approved your solar installer. To be a REC Certified
                        Solar Professional, the installer must be offering best-in-class service and reliability.
                    </p>

                    <h4 className="text-[1.4rem] md:text-[1.8rem] font-semibold mt-6 mb-5">• Long-term warranty:</h4>
                    <p className="text-[20px] md:text-[24px] mt-[-25px] text-justify hyphens-auto">
                        By choosing an REC Certified Solar Professional for your installation, you can benefit from REC’s unique REC ProTrust Warranty
                        package at no extra cost.
                        <br />
                        At Rising Sun Electric, we are proud to be a REC Certified Solar Installer, ensuring that your solar installation meets the
                        highest standards of quality and reliability. Our team of certified professionals is dedicated to providing you with not only
                        the best-in-class REC solar panels but also expert installation that Our Promise optimal performance.
                    </p>
                </div>
            </div>
        </>

    )
}

export default RceCertified
