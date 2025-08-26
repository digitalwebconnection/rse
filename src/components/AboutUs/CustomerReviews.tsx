import { FaStar } from "react-icons/fa";
const reviews = [
    {
        id: 1,
        name: "Arvind Kumar",
        image: "https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_hybrid&w=740",
        review: "I highly recommend Rising Sun Electric for Solar setup.",
        rating: 5,
    },
    {
        id: 2,
        name: "Hemangi Prajapati",
        image: "https://img.freepik.com/premium-vector/default-female-user-profile-icon-vector-illustration_276184-169.jpg",
        review: "One of the best companies in solar installation. Very good service and good customer support.",
        rating: 5,
    },
    {
        id: 3,
        name: "Ratan Jha",
        image: "https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_hybrid&w=740",
        review: "I installed 40kw solar for my home .there team is very supportive. One of the best companies for solar installation.",
        rating: 5,
    },
];

const CustomerReviews = () => {
    return (
        <>
            <div className="mt-20 mb-20 mx-auto max-w-7xl">
                <section className="flex flex-col gap-6 px-6 lg:flex-row">
                    <div className="lg:w-1/2">
                        <img
                            src="https://media.istockphoto.com/id/1337173750/photo/solar-and-wind-power.jpg?s=612x612&w=0&k=20&c=krNUQVFMq4DDPDvhKhW4SwL06NlmZ7dcHWWGDsxZzKI="
                            alt="Construction"
                            className="w-full h-64 rounded-lg"
                        />
                    </div>
                    <div className="space-y-4 lg:w-1/2">
                        <h2 className="text-2xl font-bold">
                            <span className="text-orange-400">We Earn Trust</span>, One Customer at a Time
                        </h2>
                        <p>At Rising Sun Electric, our customers are at the heart of everything we do... You are the reason we exist—our lifeblood.</p>
                        <p>Every customer... holds our unwavering attention. We strive to deliver excellence at every touchpoint.</p>
                    </div>
                </section>

                <div className="px-6 mt-10 space-y-4">
                    <p>Open and transparent communication is at the core of our values...</p>
                    <p>We invite you to share your experiences...</p>
                </div>


                <section className="py-12 bg-gray-100 my-20">
                    <div className="text-center mt-14">
                        <h3 className="text-xl font-semibold text-blue-900">Users Reviews</h3>
                    </div>
                    <div className="max-w-6xl mx-auto px-4 text-center">
                        <h2 className="text-3xl font-bold mb-10 text-gray-800">What Our Customers Say</h2>

                        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {reviews.map(({ id, name, image, review, rating }) => (
                                <div
                                    key={id}
                                    className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
                                >
                                    <img
                                        src={image}
                                        alt={name}
                                        className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                                    />
                                    <h3 className="text-xl font-semibold mb-2">{name}</h3>
                                    <p className="text-gray-600 mb-4">{review}</p>
                                    <div className="flex justify-center gap-1">
                                        {[...Array(5)].map((_, i) => (
                                            <FaStar
                                                key={i}
                                                className={`text-yellow-400 ${i < rating ? "opacity-100" : "opacity-30"}`}
                                            />
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

            </div>

        </>
    )
}

export default CustomerReviews
