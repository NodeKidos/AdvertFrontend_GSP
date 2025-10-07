import React from 'react';
import contact from '../assets/contact.jpg';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { AiOutlineInstagram } from "react-icons/ai";
import { TfiTwitterAlt } from "react-icons/tfi";
import { FaDiscord } from "react-icons/fa";

const ContactUs = () => {
  return (
    <div className="bg-yellow-400 min-h-screen pt-10 text-black">
      {/* Header */}
      <header className="text-center py-5 pt-15">
        <h1 className="text-[70px] sm:text-[90px] md:text-[110px] font-bold text-[#482F11] font-carlito">Contact Us</h1>
        <p className="text-[12px] sm:text-[14px] font-medium font-poppins">Any question or remark? Just write us a message!</p>
      </header>

      {/* Contact Information Section */}
      <div className="flex justify-center items-center pt-5 px-4 pb-10">
        <div className="bg-white rounded-tr-[37px] rounded-bl-[37px] md:rounded-tl-[37px] md:rounded-br-[37px] shadow-2xl overflow-hidden max-w-full flex flex-col sm:flex-row">
          {/* Left side - Contact Information */}
          <div className="bg-black text-yellow-400 p-5 flex-1 relative overflow-hidden md:w-1/2">
            {/* Decorative circles */}
            <div className="absolute -top-3 -left-8 w-30 h-30 bg-gray-600 rounded-full opacity-40"></div>
            <div className="absolute top-16 left-15 w-10 h-10 bg-gray-600 rounded-full opacity-30"></div>
            <div className="absolute top-1/5 -right-6 w-16 h-16 bg-gray-600 rounded-full opacity-30"></div>
            <div className="absolute bottom-20 -left-6 w-12 h-12 bg-gray-600 rounded-full opacity-40"></div>
            <div className="absolute bottom-15 right-15 w-10 h-10 bg-gray-600 rounded-full opacity-40"></div>
            <div className="absolute -bottom-1 -right-10 w-30 h-30 bg-gray-600 rounded-full opacity-30"></div>
            <div className="relative z-10">
              <h2 className="text-[20px] sm:text-[30px] font-semibold font-poppins mb-1 mt-10">Contact Information</h2>
              <p className="text-yellow-400 text-[10px] sm:text-[12px] mb-3 font-poppin">Say something to start a live chat!</p>

              <div className="space-y-6">
                <h3 className="text-[20px] sm:text-[25px] font-semibold font-carlito text-center mt-5 mb-4">Crawford Convenience Store</h3>
                <div className="flex flex-col items-center mb-2 mt-10">
                  <FaPhoneAlt className="text-yellow-400 text-[20px] sm:text-[24px] mb-2" />
                  <a href="tel:+447713183928">+44 7713 183928</a>
                </div>
                <div className="flex flex-col items-center mb-2">
                  <FaEnvelope className="text-yellow-400 text-[20px] sm:text-[24px] mb-2" />
                  <a href="mailto:Jeyams28@gmail.com">Jeyams28@gmail.com</a>
                </div>
                <div className="flex flex-col items-center mb-2">
                  <FaMapMarkerAlt className="text-yellow-400 text-[20px] sm:text-[24px] mb-2" />
                  <span>200 Gloucester Road</span>
                </div>
                <p className="flex items-center justify-center mb-2">Bishopston, Bristol</p>
                <p className="flex items-center justify-center mb-4">BS7 8NU</p>
                <div className="flex justify-center space-x-4 mt-6">
                  <div className='bg-[#262626] rounded-full w-fit h-fit p-2'>
                    <a href="#" className="text-yellow-400 text-xl sm:text-2xl"><TfiTwitterAlt /></a>
                  </div>
                  <div className='bg-[#262626] rounded-full w-fit h-fit p-2'>
                    <a href="#" className="text-yellow-400 text-xl sm:text-2xl"><AiOutlineInstagram /></a>
                  </div>
                  <div className='bg-[#262626] rounded-full w-fit h-fit p-2'>
                    <a href="#" className="text-yellow-400 text-xl sm:text-2xl"><FaDiscord /></a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Right side - Image (Responsive behavior) */}
          <div className="flex-1 relative hidden sm:block w-1/2"> {/* Show on large screens only */}
            <div
              className="absolute inset-0 bg-black opacity-30"
              style={{ filter: 'blur(30px)' }}
            />
            <img
              src={contact}
              loading="lazy"
              alt="Contact Image"
              className="rounded-r-lg shadow-lg max-w-full sm:max-w-4xl object-cover "
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
