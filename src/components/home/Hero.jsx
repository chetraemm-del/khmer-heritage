
function Hero() {
  return (
    <section
      className="relative min-h-150 flex items-center bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/angkor-wat-hero.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10">
        <h1 className="text-white text-4xl md:text-6xl font-bold leading-tight max-w-2xl">
          ស្វែងយល់ពីមរតកខ្មែរ
        </h1>
       <p className="text-white text-lg mt-4 max-w-2xl leading-relaxed ml-1 font-serif ">
          ស្វែងយល់ពីប្រវត្តិសាស្ត្រដ៏រុងរឿង ស្ថាបត្យកម្មប្រាសាទបុរាណ និងវប្បធម៌ដ៏សម្បូរបែបរបស់កម្ពុជា។ ស្វែងរកចំណេះដឹង និងស្វែងយល់ពីតម្លៃនៃមរតកដូនតាខ្មែរ ដែលបន្សល់ទុកសម្រាប់មនុស្សជំនាន់ក្រោយ។
        </p>
        <div className="mt-6 flex gap-4 font-serif">
            <button className="bg-amber-500 text-black px-6 py-3 rounded-md font-semibold hover:bg-amber-600 transform transition duration-300 hover:scale-105">
              ស្វែងយល់បន្ថែម
            </button>
            <button className="bg-transparent border border-white text-white px-6 py-3 rounded-md font-semibold hover:bg-white/20 transform transition duration-300 hover:scale-105">
              អានអត្ថបទ
            </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
