import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import { FaFacebookF, FaInstagram } from 'react-icons/fa';
import { FaSquareXTwitter } from "react-icons/fa6";
import useAdmin from '../utils/useAdmin';

export default function Footer() {
      const {isAdmin} = useAdmin()
    return !isAdmin &&
     <footer className="w-full bg-[#F2C744] text-black text-xs sm:text-sm md:text-base">
            {/* Decorative stripes */}
            <div className="bg-black h-2 sm:h-3 w-full" />
            <div className="bg-yellow-400 h-1 w-full" />
            <div className="bg-black h-1 w-full mb-1" />
            <div className="bg-yellow-400 h-1 w-full" />
            <div className="bg-black h-1 w-full mb-1 sm:mb-2" />
            <div className="bg-black h-2 sm:h-3 w-full mb-2 sm:mb-4" />

            {/* Main 3-column layout */}
            <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 px-2 sm:px-4 md:px-6 pb-4 sm:pb-6 mt-6">
                {/* Left: Logo + Address */}
                <div className="flex flex-row md:flex-col items-center md:items-start gap-2 justify-evenly">
                    <img loading="lazy" src={logo} alt="Logo" className="h-24 md:h-26 lg:h-28 object-contain" />
                    <div className="leading-tight text-center md:text-left">
                        <div className="font-bold font-carlito text-[20px] md:text-[36px]">Crawford Convenience Store</div>
                        <p className="font-carlito text-[20px] md:text-[36px] text-left ">
                            200 Gloucester Road<br />
                            Bishopston, Bristol<br />
                            BS7 8NU
                        </p>
                    </div>
                </div>

                {/* Center: Operating Hours + Icons */}
                <div className="flex flex-col items-center gap-2 font-carlito mt-4 sm:mt-0">
                    <div className="font-bold font-poppins mb-1 text-[20px] md:text-[36px] md:text-base">We Operates on</div>
                    <div className="text-[20px] md:text-[36px] md:text-base font-carlito text-center leading-snug">
                        <p>
                            Monday - Saturday<br />
                            7.00 am - 11.00 pm
                        </p>
                        <p className="mt-2">
                            Sunday<br />
                            7.00 am - 10.00 pm
                        </p>
                    </div>
                    <div className="flex gap-2 sm:gap-3 md:gap-4 mt-2 text-lg sm:text-xl">
                        <a href="#"><FaSquareXTwitter /></a>
                        <a href="#"><FaFacebookF /></a>
                        <a href="#"><FaInstagram /></a>
                    </div>
                </div>

                {/* Right: Useful Links */}
                <div className="flex flex-col items-center md:items-end gap-1 font-carlito mt-4 sm:mt-0">
                    <div className="font-bold font-poppins mb-1 text-[20px] md:text-[36px] md:text-base">Useful Links</div>
                    <div className='flex flex-row md:flex-col gap-2'>
                    <Link to="/" className="hover:underline text-[20px] md:text-[36px]">Home</Link>
                    <Link to="/offers" className="hover:underline text-[20px] md:text-[36px]">Offers</Link>
                    <Link to="/contact" className="hover:underline text-[20px] md:text-[36px]">Contact</Link>
                    <a href="mailto:store@example.com" className="hover:underline text-[20px] md:text-[36px]">Mail us</a>
                    </div>
                </div>
            </div>

            {/* Footer copyright */}
            <p className="text-center pb-2 sm:pb-4 pt-1 sm:pt-2 w-full">copyrights received @2025</p>
        </footer>
       

}