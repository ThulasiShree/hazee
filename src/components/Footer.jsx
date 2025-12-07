import {
  FiLinkedin,
  FiFacebook,
  FiInstagram,
  FiX,
  FiPhone,
  FiMail,
  FiMapPin
} from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-gray-100 py-14 mt-16">

      {/* TOP SECTION */}
      <div
        className="
        max-w-7xl mx-auto px-6 
        grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 
        gap-12
        pb-12 border-b
      "
      >

        {/* LEFT – COMPANY INFO */}
        <div className="text-center md:text-left">
          <div className="flex justify-center md:justify-start items-center gap-3">
            <img src="/logo.png" alt="Logo" className="w-11 h-11" />
            <h3 className="text-2xl font-semibold">Hazee Access</h3>
          </div>

          <p className="text-gray-600 mt-4 leading-relaxed max-w-sm mx-auto md:mx-0 text-justify md:text-left">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum
            doloribus error vero impedit repudiandae voluptatem molestiae?
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex justify-center md:justify-start gap-5 mt-6">
            {[FiLinkedin, FiX, FiFacebook, FiInstagram].map((Icon, idx) => (
              <a
                key={idx}
                className="
                  p-3 rounded-full bg-white shadow 
                  transition duration-300 transform hover:scale-110
                  hover:bg-black hover:text-white
                "
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        {/* CENTER – COMPANY LINKS */}
        <div className="text-center md:text-left">
          <h3 className="text-xl font-semibold mb-5">Company</h3>

          <ul className="space-y-3 text-gray-700">
            {["About Us", "Careers", "Press", "Blog", "Partners"].map((item, i) => (
              <li key={i}>
                <a className="hover:text-black hover:translate-x-1 inline-block transition duration-200">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT – CONTACT */}
        <div className="text-center md:text-left">
          <h3 className="text-xl font-semibold mb-5">Contact</h3>

          {/* LESS GAP BETWEEN ICON & TEXT */}
          <div className="flex justify-center md:justify-start gap-3 mb-4">
            <FiPhone size={20} className="text-gray-700 mt-1" />
            <p className="text-gray-700">+91 9876543210</p>
          </div>

          <div className="flex justify-center md:justify-start gap-3 mb-4">
            <FiMail size={20} className="text-gray-700 mt-1" />
            <p className="text-gray-700">support@example.com</p>
          </div>

          <div className="flex justify-center md:justify-start gap-3">
            <FiMapPin size={20} className="text-gray-700 mt-1" />
            <p className="text-gray-700 leading-relaxed max-w-xs mx-auto md:mx-0">
              Richi Complex, No-131, St. Anthony's Road,<br />
              5th Main, Chinnappa Layout,<br />
              Kammanahalli, Bangalore - 560084
            </p>
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div
        className="
        max-w-7xl mx-auto px-6 pt-6
        flex flex-col md:flex-row 
        justify-between items-center 
        gap-4 text-gray-600
      "
      >
        <p className="text-center">
          © {new Date().getFullYear()} Hazee Access. All rights reserved.
        </p>

        <div className="flex gap-6 text-sm">
          {["Terms of Service", "Privacy Policy", "Cookie Policy"].map((item, i) => (
            <a
              key={i}
              className="hover:text-black hover:underline transition duration-200"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
