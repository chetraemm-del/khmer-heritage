import { Link } from "react-router-dom";

function Hero() {
  return (
    <section
      className="relative min-h-130 sm:min-h-140 lg:min-h-150 flex items-center bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/angkor-wat-hero.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 py-16 sm:px-8 lg:px-10">
        <h1 className="text-white text-[clamp(2.25rem,8vw,4rem)] md:text-5xl lg:text-6xl font-bold leading-[1.15] max-w-2xl">
          ស្វែងយល់ពីមរតកខ្មែរ
        </h1>
       <p className="text-white text-base sm:text-lg mt-4 max-w-2xl leading-relaxed font-serif">
          ស្វែងយល់ពីប្រវត្តិសាស្ត្រដ៏រុងរឿង ស្ថាបត្យកម្មប្រាសាទបុរាណ និងវប្បធម៌ដ៏សម្បូរបែបរបស់កម្ពុជា។ ស្វែងរកចំណេះដឹង និងស្វែងយល់ពីតម្លៃនៃមរតកដូនតាខ្មែរ ដែលបន្សល់ទុកសម្រាប់មនុស្សជំនាន់ក្រោយ។
        </p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4 font-serif">
            <Link to = "/about">
            <button className="w-full sm:w-auto bg-amber-500 text-black px-6 py-3 rounded-md font-semibold hover:bg-amber-600 transform transition duration-300 hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
              ស្វែងយល់បន្ថែម
            </button></Link>
            <Link to = "articles">
            <button className="w-full sm:w-auto bg-transparent border border-white text-white px-6 py-3 rounded-md font-semibold hover:bg-white/20 transform transition duration-300 hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
              អានអត្ថបទ
            </button>
            </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
