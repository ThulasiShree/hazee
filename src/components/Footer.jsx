import { FiLinkedin, FiFacebook, FiInstagram, FiX, FiPhone, FiMail, FiMapPin } from "react-icons/fi";


export default function Footer() {
    return (
        <footer className="bg-gray-100 py-10 mt-10">

            {/* TOP SECTION */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 pb-8 border-b">

                {/* Company Info — LEFT */}
                <div className="text-left flex flex-col">
                    <div className="flex items-center gap-3">
                        <img src="/logo.png" alt="Logo" className="w-10 h-10" />
                        <h3 className="text-xl font-semibold">Hazee Access</h3>
                    </div>
                    <p className="text-gray-600 mt-4 max-w-sm text-justify">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum doloribus error vero, quibusdam impedit repudiandae voluptatem molestiae? Sint veritatis aliquam laboriosam fuga optio, deserunt aliquid, odio, non harum omnis consequatur!
                    </p>

                    {/* Social Icons in Circles */}
                    <div className="flex justify-between mt-5">
                        <a href="#" className="bg-white text-blue-600 p-3 rounded-full shadow hover:bg-blue-600 hover:text-white transition transform hover:scale-110">
                            <FiLinkedin size={20} />
                        </a>
                        <a href="#" className="bg-white text-blue-500 p-3 rounded-full shadow hover:bg-black hover:text-white transition transform hover:scale-110">
                            <FiX size={20} />
                        </a>
                        <a href="#" className="bg-white text-blue-700 p-3 rounded-full shadow hover:bg-blue-700 hover:text-white transition transform hover:scale-110">
                            <FiFacebook size={20} />
                        </a>
                        <a href="#" className="bg-white text-pink-500 p-3 rounded-full shadow hover:bg-pink-500 hover:text-white transition transform hover:scale-110">
                            <FiInstagram size={20} />
                        </a>
                    </div>
                </div>

                {/* Links — CENTER */}
                <div className="flex flex-col items-center">
                    <h3 className="text-lg font-semibold mb-5">Company</h3>
                    <ul className="space-y-2 text-gray-700">
                        <li><a href="/about" className="hover:text-black transition inline-block">About Us</a></li>
                        <li><a href="/" className="hover:text-black transition inline-block">Careers</a></li>
                        <li><a href="/" className="hover:text-black transition inline-block">Press</a></li>
                        <li><a href="/" className="hover:text-black transition inline-block">Blog</a></li>
                        <li><a href="/" className="hover:text-black transition inline-block">Partners</a></li>
                    </ul>
                </div>

                {/* Contact — RIGHT */}
                <div className="flex flex-col justify-between pl-10">
                    <h3 className="text-lg font-semibold mb-3">Contact</h3>
                    <div className="flex flex-row gap-5">
                        <FiPhone size={24} className="hover:text-blue-600 transition cursor-pointer" />
                        <p>+91 9876543210</p>
                    </div>
                    <div className="flex flex-row gap-5">
                        <FiMail size={24} className="hover:text-red-500 transition cursor-pointer" />
                        <p>support@example.com</p>
                    </div>
                    <div className="flex flex-row gap-5">
                        <FiMapPin size={24} className="hover:text-green-600 transition cursor-pointer" />
                        <p>Richi Complex, No-131, St.Anthony's Road,<br />
                            5th Main, 4th cross chinnappa layout, <br />
                            Kammanahalli, St.Thomas Town,<br />
                            Bangalore - 560084</p>
                    </div>
                </div>

            </div>

            {/* BOTTOM SECTION */}
            <div className="max-w-7xl mx-auto px-4 pt-6 flex flex-col md:flex-row items-center justify-between text-gray-600">
                <p>© {new Date().getFullYear()} My Company. All rights reserved.</p>

                <div className="flex gap-6 mt-4 md:mt-0">
                    <a href="#" className="hover:text-black transition">Terms of Service</a>
                    <a href="#" className="hover:text-black transition">Privacy Policy</a>
                    <a href="#" className="hover:text-black transition">Cookie Policy</a>
                </div>
            </div>

        </footer>
    );
}
