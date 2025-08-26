import abuthero from "../../assets/1.jpg"

const Hero = () => {
    return (
        <>
            <section className="relative h-[90vh] flex items-center justify-left overflow-hidden">
                <img src={abuthero} alt="" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40" />
                <div className="relative z-10 max-w-4xl px-4 text-white  ">
                    <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4"
                    >
                        About Us
                    </h1>
                    <a
                        href="#explore"
                        className="inline-block bg-primary hover:bg-primary/80 text-white px-6 py-3 rounded-md font-semibold transition"
                    >
                        Explore More
                    </a>
                    
                </div>
            </section>
        </>
    )
}

export default Hero
