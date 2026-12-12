function About() {
  return (
    <div>
      <header className="relative overflow-hidden bg-heritage-primary px-5 py-12 text-white sm:px-8 sm:py-16 lg:px-10">
        <div className="absolute inset-0 bg-[url('/images/arpsara-about.jpg')] bg-cover bg-top opacity-50" />
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative mx-auto max-w-4xl">
          <h1 className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            អំពី Khmer Heritage
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/85 sm:text-lg">
            Khmer Heritage គឺជាគេហទំព័រដែលបង្កើតឡើងដើម្បីចែករំលែកចំណេះដឹង
            និងជួយឱ្យអ្នកអានស្វែងយល់អំពីប្រវត្តិសាស្ត្រ វប្បធម៌ ប្រាសាទបុរាណ
            និងប្រពៃណីដ៏សម្បូរបែបរបស់ខ្មែរ។
          </p>
          <p className="mt-4 max-w-3xl text-base leading-8 text-white/85 sm:text-lg">
            គោលបំណងរបស់គេហទំព័រ គឺថែរក្សា និងផ្សព្វផ្សាយមរតកខ្មែរ
            ដើម្បីឱ្យមនុស្សជំនាន់ក្រោយអាចស្វែងយល់ ស្រឡាញ់
            និងបន្តចូលរួមថែរក្សាអត្តសញ្ញាណជាតិរបស់យើង។
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
        <section>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-bold text-heritage-primary sm:text-3xl">
              ស្វែងយល់ពីមរតកខ្មែរ
            </h2>
            <p className="mt-4 leading-8 text-gray-600">
              មរតកខ្មែរមានច្រើនជ្រុងជ្រោយ និងមានតម្លៃសម្រាប់មនុស្សគ្រប់ជំនាន់។
              Khmer Heritage ប្រមូលផ្តុំប្រធានបទសំខាន់ៗ ដើម្បីឱ្យអ្នកអានអាចស្វែងយល់បានកាន់តែងាយស្រួល។
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <article className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-xl font-bold text-heritage-primary">
                ប្រវត្តិសាស្ត្រខ្មែរ
              </h3>
              <p className="mt-4 leading-8 text-gray-600">
                ស្វែងយល់ពីព្រឹត្តិការណ៍ សម័យកាល និងបុគ្គលសំខាន់ៗ
                ដែលបានចូលរួមកសាងដំណើររបស់ប្រទេសកម្ពុជា។
              </p>
            </article>

            <article className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-xl font-bold text-heritage-primary">
                ប្រាសាទ និងស្ថាបត្យកម្ម
              </h3>
              <p className="mt-4 leading-8 text-gray-600">
                ស្គាល់ពីប្រាសាទបុរាណ ស្នាដៃចម្លាក់
                និងភាពប៉ិនប្រសប់ផ្នែកស្ថាបត្យកម្មដែលដូនតាបានបន្សល់ទុក។
              </p>
            </article>

            <article className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-xl font-bold text-heritage-primary">
                វប្បធម៌ និងប្រពៃណី
              </h3>
              <p className="mt-4 leading-8 text-gray-600">
                ស្វែងយល់ពីសិល្បៈ របាំ ពិធីបុណ្យ និងទំនៀមទម្លាប់
                ដែលបង្ហាញពីអត្តសញ្ញាណ និងរបៀបរស់នៅរបស់ប្រជាជនខ្មែរ។
              </p>
            </article>
          </div>
        </section>

        <section className="mt-14 rounded-2xl border border-heritage-gold/20 bg-heritage-gold/5 px-6 py-10 sm:mt-20 sm:px-10">
          <h2 className="text-2xl font-bold text-heritage-primary sm:text-3xl">
            ចំណេះដឹងសម្រាប់មនុស្សជំនាន់ក្រោយ
          </h2>
          <p className="mt-4 max-w-4xl leading-8 text-gray-600">
            ការស្គាល់ពីអតីតកាលជួយឱ្យយើងយល់ពីតម្លៃ និងអត្តសញ្ញាណរបស់ខ្លួន។
            យើងសង្ឃឹមថា ខ្លឹមសារនៅលើគេហទំព័រនេះនឹងជំរុញឱ្យអ្នកអានចង់ស្វែងយល់បន្ថែម
            ចែករំលែកចំណេះដឹង និងចូលរួមថែរក្សាមរតកខ្មែរឱ្យបន្តទៅមុខ។
          </p>
        </section>
      </main>
    </div>
  );
}

export default About;