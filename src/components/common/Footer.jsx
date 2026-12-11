import logo from "../../assets/logo.png";
function Footer() {
  const quickLinks = ["ទំព័រដើម", "ប្រវត្តិសាស្ត្រ", "ប្រាសាទបុរាណ", "វប្បធម៌"];
  const articleLinks = ["អត្ថបទថ្មីៗ", "អត្ថបទពិសេស"];

  return (
    <footer className="bg-heritage-primary text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-2">
            <img
              src={logo}
              alt="Khmer Heritage"
              className="h-auto w-36 brightness-0 invert"
            />
            <p className="mt-5 max-w-md text-sm leading-7 text-white/75 sm:text-base">
              រក្សាការរស់រវើកនៃមរតកវប្បធម៌ ខ្មែរ និងផ្សព្វផ្សាយចំណេះដឹងអំពីប្រវត្តិសាស្ត្រ
              ស្ថាបត្យកម្ម និងសិល្បៈដ៏មានតម្លៃរបស់ប្រទេសកម្ពុជា។
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-lg font-bold">តំណភ្ជាប់លឿន</h2>
            <ul className="space-y-3 text-sm text-white/75">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="transition-colors hover:text-heritage-gold">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-lg font-bold">អត្ថបទ</h2>
            <ul className="space-y-3 text-sm text-white/75">
              {articleLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="transition-colors hover:text-heritage-gold">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        

        <div className="flex flex-col items-center justify-between gap-5 border-t border-white/15 py-6 sm:flex-row">
          <p className="text-center text-sm text-white/65 ">
            © {new Date().getFullYear()} Khmer Heritage. រក្សាសិទ្ធិគ្រប់យ៉ាង
          </p>
          <p className="text-center text-sm text-white/65">
           Designed & Developed by Chhum Chetra
          </p>
          
        </div>
      </div>
    </footer>
  );
}

export default Footer;
