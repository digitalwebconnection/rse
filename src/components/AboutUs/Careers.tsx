import { useState } from 'react';

const Careers = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleDropdown = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const jobOpenings = [
    {
      title: '1: Solar Site Survey Specialist',
      content: (
        <>
          <p>
            As a Solar Site Survey Technician, you will gather critical project information to facilitate the Solar Design phase.
          </p>
          <ul className="mt-2 ml-6 list-disc">
            <li>Conducting roof measurements and shade analysis.</li>
            <li>Documenting electrical details and capturing site photos.</li>
            <li>Analyzing SunEye shade data and generating reports.</li>
            <li>Collaborating with the Site Engineer Supervisor and Project Leader to review site conditions.</li>
          </ul>
          <h4 className="mt-4 font-bold">Essential Duties:</h4>
          <ul className="ml-6 list-disc">
            <li>Start each day from our Livermore office.</li>
            <li>Review project details with the sales and operations team.</li>
            <li>Engage with customers to address questions and requests.</li>
          </ul>
          <h4 className="mt-4 font-bold">Ideal Candidate Qualifications:</h4>
          <ul className="ml-6 list-disc">
            <li>2+ years of solar experience in related roles.</li>
            <li>Diploma in Electrical Engineering preferred.</li>
            <li>Detail-oriented and tech-savvy.</li>
            <li>Comfortable working on ladders and roofs.</li>
            <li>Battery backup experience is a plus.</li>
          </ul>
          <h4 className="mt-4 font-bold">Position Details:</h4>
          <ul className="ml-6 list-disc">
            <li>This is a full-time role with additional benefits.</li>
          </ul>
        </>
      ),
    },
    {
      title: '2: Solar Tech Support Specialist',
      content: (
        <>
          <p>
            As a Solar Tech Support Specialist, you will troubleshoot and resolve issues with solar systems.
          </p>
          <ul className="mt-2 ml-6 list-disc">
            <li>Diagnosing and troubleshooting system issues.</li>
            <li>Collaborating with monitoring companies and service technicians.</li>
            <li>Scheduling service appointments with customers.</li>
          </ul>
          <h4 className="mt-4 font-bold">Essential Functions:</h4>
          <ul className="ml-6 list-disc">
            <li>Start each day at our Mumbai office.</li>
            <li>Maintain organized workflows and proactive problem-solving.</li>
          </ul>
          <h4 className="mt-4 font-bold">Ideal Candidate Profile:</h4>
          <ul className="ml-6 list-disc">
            <li>Computer literacy and strong communication.</li>
            <li>Ability to work independently.</li>
            <li>Licensed Electrician or ITI with 5+ years of experience.</li>
          </ul>
        </>
      ),
    },
    {
      title: '3: Full Charge Bookkeeper',
      content: (
        <>
          <p>
            We are seeking a detail-oriented Bookkeeper to manage financial operations.
          </p>
          <h4 className="mt-4 font-bold">Key Responsibilities:</h4>
          <ul className="mt-2 ml-6 list-disc">
            <li>Oversee full-cycle accounting and manage monthly close processes.</li>
            <li>Prepare financial statements and reconcile accounts.</li>
            <li>Coordinate with CPA and support audits.</li>
          </ul>
          <h4 className="mt-4 font-bold">Skills and Experience Required:</h4>
          <ul className="ml-6 list-disc">
            <li>Bachelor’s/Associate’s degree in Accounting or related field.</li>
            <li>5+ years of bookkeeping experience.</li>
            <li>Proficiency in QuickBooks and GAAP.</li>
            <li>Strong communication and problem-solving skills.</li>
          </ul>
        </>
      ),
    },
    {
      title: '4: Residential Energy Sales Consultant',
      content: (
        <>
          <p>
            Join our inside sales team and educate homeowners on the benefits of solar energy.
          </p>
          <h4 className="mt-4 font-bold">Key Responsibilities:</h4>
          <ul className="mt-2 ml-6 list-disc">
            <li>Educate homeowners, analyze usage, sell systems.</li>
            <li>Participate in team meetings and secure contracts.</li>
          </ul>
          <h4 className="mt-4 font-bold">Qualifications:</h4>
          <ul className="ml-6 list-disc">
            <li>2+ years in sales or customer service.</li>
            <li>Licensed Electrical Engineer preferred.</li>
            <li>Strong communication skills.</li>
          </ul>
        </>
      ),
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="w-full">
        <div
          className="relative h-[400px] bg-cover bg-center flex items-center justify-center"
          style={{ backgroundImage: `url("https://images.pexels.com/photos/356036/pexels-photo-356036.jpeg")` }}
        >
          <div className="absolute inset-0 bg-black opacity-60"></div>
          <h2 className="relative flex items-center gap-3 text-4xl font-bold text-white md:text-5xl">
            <span className="text-5xl text-yellow-400">☀️</span>
            Career
          </h2>
        </div>
      </section>

      {/* Job Listings */}
      <div className="w-full p-4 md:p-10 mx-auto max-w-7xl">
        <h1 className="mb-10 text-3xl font-bold text-center text-gray-800">
          Join Our Team at Rising Sun Electrics
        </h1>

        <div className="space-y-6">
          {jobOpenings.map((job, index) => (
            <div key={index} className="border rounded shadow-md">
              <button
                onClick={() => toggleDropdown(index)}
                className="flex items-center w-full gap-3 px-5 py-4 text-xl font-semibold text-left bg-white hover:bg-gray-100"
              >
                <img
                  src="https://cdn-icons-png.flaticon.com/256/869/869869.png"
                  alt="Icon"
                  className="w-6 h-6"
                />
                {job.title}
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 text-lg text-gray-800 bg-gray-100">
                  {job.content}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};



export default Careers
