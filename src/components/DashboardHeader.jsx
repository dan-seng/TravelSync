import bgImg from "../assets/travel.jpg";


export default function DashobardHeader() {
    return (
        <div className="relative bg-cover bg-center w-full min-h-[300px] md:min-h-[500px]"
        style={{ backgroundImage: `url(${bgImg})` }}
        >

           <div className="absolute inset-0 backdrop-blur-none bg-white/70 flex flex-col items-center justify-center px-4 py-8">
                <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold text-center text-black mb-4 md:mb-6 lg:mb-8">
                    TravelSync
                </h1>
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-center text-gray-800 max-w-4xl mx-auto px-2">
                    Discover new destinations, plan your perfect itinerary, and experience unforgettable adventures with TravelSync.
                </p> 
            </div>
        </div>
    )
}