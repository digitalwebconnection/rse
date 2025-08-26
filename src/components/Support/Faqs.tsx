
import { useState } from "react";

const faqItems = [
  {
    question: "1. How much does solar panel installation cost?",
    answer:
      "The cost of solar panel installation depends on many factors, including the size of the system, the type of panels, the inverter, and the type of mounting structure. It’s important to assess your energy consumption, roof space, and long-term savings to get an accurate estimate. We offer free consultations to provide a customized quote based on your needs.",
    image:
      "https://blog.ecoflow.com/za/wp-content/uploads/2023/06/image4-10-2-1024x576.jpg",
  },
  {
    question: "2. What types of solar services do you offer?",
    answer:
      "We provide industrial, commercial, residential, and high-rise solar solutions, including design, installation, maintenance, and performance monitoring, customized to meet your energy needs. Our experienced team handles the entire installation process with minimal disruption to your daily routine.",
    image:
      "https://www.loomsolar.com/cdn/shop/articles/7_be00d5d2-be2e-4111-9f85-a81ed5ea8bef.jpg?v=1633614109",
  },
  {
    question: "3. What is the lifespan of a solar panel?",
    answer:
      "Most solar panels have a lifespan of 25–30 years, with warranties covering performance for at least 20 years. Proper maintenance can extend their efficiency. Regular maintenance, including cleaning and inspection, can help extend the lifespan and ensure your system operates efficiently for decades. Solar panels usually continue to generate electricity at 80% of their original efficiency even after 25 years, making them a long-term investment in both energy savings and sustainability.",
    image:
      "https://content.jdmagicbox.com/v2/comp/chennai/m6/044pxx44.xx44.130718163600.y7m6/catalogue/sri-vishnu-power-controls-mogappair-west-chennai-inverter-dealers-42b831j.jpg",
  },
  {
    question: "4. Do you offer maintenance services?",
    answer:
      "Absolutely. We offer ongoing maintenance and cleaning services to ensure your solar system operates at peak efficiency for years to come. Our team checks for any wear and tear, cleans the panels to remove debris, and identifies potential issues before they become major problems. This proactive approach can help extend the life of your system, maximize energy generation, and improve overall efficiency.",
    image:
      "https://greenhouse.solar/wp-content/uploads/2018/10/Commercial-Rooftop-Solar-Install-2000x1200.jpg",
  },
  {
    question: "5. How do I get started with a solar installation?",
    answer:
      "Our experts will assess your energy needs, design a custom solution, and guide you through the entire process, from installation to after-sales support. Our experts will conduct a free on-site consultation to assess your energy needs, roof space, and available sunlight. Contact us for a free consultation.",
    image:
      "https://o3energy.com/wp-content/uploads/2020/01/O3_commercial-solar-panels-in-rows-on-top-of-buildings.jpg",
  },
];

const Faqs = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <>

      <section className="w-full mb-12">
        <div
          className="relative h-[400px] bg-cover bg-center flex items-center justify-center"
          style={{ backgroundImage: `url("https://images.pexels.com/photos/356036/pexels-photo-356036.jpeg")` }}
        >
          <div className="absolute inset-0 bg-black opacity-60"></div>
          <h2 className="relative flex items-center gap-3 text-4xl font-bold text-white md:text-5xl">
         
            FAQ`S
          </h2>
        </div>
      </section>
      <h1 className="mb-6 text-3xl font-bold text-center">FAQ'S</h1>
      <div className="mt-48 pb-12 mb-12">

        <div className="w-[93%] mx-auto flex flex-wrap justify-center gap-12 pt-16 -mt-36">
          <div className="flex-1 min-w-[300px] max-w-xl">
            {faqItems.map((item, index) => (
              <details
                key={index}
                className="mb-4 overflow-hidden border border-gray-300 rounded-lg"
                open={activeIndex === index}
                onClick={() => setActiveIndex(index)}
              >
                <summary className="flex items-center justify-between px-4 py-3 text-xl font-medium bg-gray-100 cursor-pointer">
                  {item.question}
                  <span className="text-2xl transition-transform duration-300 transform">
                    {activeIndex === index ? "▾" : "▸"}
                  </span>
                </summary>
                <p className="p-4 text-base bg-white">{item.answer}</p>
              </details>
            ))}
          </div>

          <div
            className="flex-1 min-w-[300px] max-w-xl rounded-2xl bg-cover bg-center h-[500px] transition-all duration-500 "
            style={{ backgroundImage: `url(${faqItems[activeIndex].image})` }}
          />
        </div>

      </div>
    </>
  );
}

export default Faqs
