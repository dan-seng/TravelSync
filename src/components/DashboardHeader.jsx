
export default function DashobardHeader() {
    return (
        <div className="relative bg-[url('./travel.jpg')] bg-cover bg-center w-full h-120 ">
           <div className="absolute inset-0 backdrop-blur-none  bg-white/70">
                <h1 className="text-9xl font-bold text-center text-black pt-20 mb-10">TravelSync</h1>
                <p className="text-center text-2xl text-gray-800 font-[Lora]  max-w-4xl mx-auto">
                   Discover new destinations, plan your perfect itinerary, and experience unforgettable adventures with TravelSync. From hidden gems to iconic landmarks, we help you explore the world effortlessly and create memories that last a lifetime.
                </p> 
            </div>
         </div>
    )
}