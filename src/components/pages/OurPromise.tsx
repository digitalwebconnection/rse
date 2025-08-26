import { useEffect, useRef, useState } from 'react';
import Hero from "../../assets/25.jpg"

const slides = [
  {
    image: '/images/card_6.JPG',
    heading: 'OUR PROMISE',
    icon: 'https://cdn-icons-png.flaticon.com/256/869/869869.png',
  },
];

const timelineSteps = [
  {
    title: '<span class="text-orange-500">15-Year Warranty</span> — Only from Rising Sun Electric',
    description:'We proudly offer a 15-year warranty that sets us apart. With over years of experience, we are a trusted partner for homeowners and businesses. Our skilled team handles various electrical projects safely and efficiently. Whether working on a home renovation or a commercial installation, you can rely on our excellent service. We look forward to helping you!!',
    image:'https://energy-oil-gas.com/wp-content/uploads/sites/3/2023/05/Solar-panels-800x445.jpg',
  },
  {
    title: 'Your Reliable Partner in Clean Energy',
    description:"By choosing us, you enter a partnership grounded in trust and innovation. We are committed to understanding your unique needs and delivering high-quality electrical services that exceed your expectations. Together, we can turn your ideas into reality and create sustainable energy solutions that benefit both your project and the community.",
    image: 'https://img.freepik.com/free-photo/solar-panels-roof-solar-cell_335224-1324.jpg?semt=ais_hybrid&w=740',
  },
  {
    title: 'Creating a Cleaner Tomorrow',
    description:'Every solar panel installed makes a difference. By choosing solar energy, you reduce your dependence on fossil fuels, cut down harmful carbon emissions, and help combat climate change. At Rising Sun Electric, we believe in creating a greener, healthier planet for future generations. Join us in making a powerful environmental impact – one rooftop at a time.',
    image:
      'https://www.empowersolaraustralia.com.au/wp-content/uploads/2023/10/Future-of-Solar-Energy-in-Australia-2024.jpg',
  },
  {
    title: 'Start Your Solar Journey with Assurance.',
    description:'At Rising Sun Electric, you are not only transitioning to renewable energy, but you are also choosing reliability, sustainability, and exceptional quality. Allow us to energize your life with dependable solutions for years ahead.',
    image:
      'https://www.loomsolar.com/cdn/shop/articles/3KW_Off_grid_Solar_System_Installation_in_Raigrah_-_2_e18f8ade-e854-4b14-b23a-89f92c2a45af.jpg?v=1633613996',
  },
];


const OurPromise = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sliderRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);
  return (
    <>
      <div className="w-full">
        {/* Slider Section */}
        <div className="flex items-center justify-center overflow-hidden bg-gray-100">
          <div className="relative w-full overflow-hidden">
            <div
              className="flex transition-transform duration-500"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              ref={sliderRef}
            >
              {slides.map((slide, index) => (
                <div key={index} className="relative flex-none w-full">
                  <img
                    src={Hero}
                    alt="slide"
                    className="w-full h-[500px] object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40" />
                  {/* <div className="absolute inset-0 z-10 " />
                   */}
                  <div className="absolute bottom-[15%] left-[5%] text-white z-20">
                    <h2 className="text-[3vw] flex items-center gap-4">
                      {/* <img
                        src={slide.icon}
                        className="inline w-12"
                        alt="icon"
                      /> */}
                      {slide.heading}
                    </h2>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Title Section */}
        <div className="mt-12 text-center">
          <h1 className="text-[2.3rem] md:text-[1.5rem]">
            <span className="text-[#ff9900]">TRUST</span> <br /> Don’t Roll the Dice
          </h1>
        </div>

        {/* Timeline Section */}
        <div className="relative w-[80%] mx-auto py-10">
          <div className="hidden md:block absolute top-0 left-1/2 w-1 h-full bg-[#e68c41] transform -translate-x-1/2" />
          {timelineSteps.map((step, i) => (
            <div
              key={i}
              className={`relative flex justify-between items-center my-8 flex-col md:flex-row ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
            >
              <img
                src={step.image}
                alt=""
                className="w-[350px] md:w-[550px] drop-shadow-[7px_7px_1px_#f57c00] mb-4 md:mb-0"
              />
              <div className="relative w-full md:w-[40%] bg-white p-6 rounded-lg shadow-lg">
                <h3
                  className="mb-2 text-xl font-bold text-black"
                  dangerouslySetInnerHTML={{ __html: step.title }}
                />
                <p className="text-lg leading-8 text-justify text-black">
                  {step.description}
                </p>
              </div>
              {/* <div className="absolute z-10 flex items-center justify-center w-10 h-10 transform -translate-x-1/2 bg-white rounded-full shadow-md left-1/2 md:static md:translate-x-0">
                <img
                  src="https://cdn-icons-png.flaticon.com/256/869/869869.png"
                  className="w-[40px]"
                  alt="icon"
                />
              </div> */}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default OurPromise
