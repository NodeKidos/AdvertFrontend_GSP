import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import bottleLogo from '../assets/logo.png';
import shopImage from '../assets/Shop 1.png';
import icon1 from '../assets/icon1.png';
import icon2 from '../assets/icon2.png';
import icon3 from '../assets/icon3.png';
import icon4 from '../assets/icon4.png';
import icon5 from '../assets/icon5.png';
import icon6 from '../assets/icon6.png';
import waveBackground from '../assets/wave_background.png';
import offer1 from '../assets/offer1.png';
import offer2 from '../assets/offer2.png';
import offer3 from '../assets/offer3.png';
import offer4 from '../assets/offer4.jpg';
import offer5 from '../assets/offer5.jpg';
import johnnieWalker from '../assets/Johnnie-Walker.png';
import glenfiddich from '../assets/glenfiddich.png';
import chivasRegal from '../assets/Chivas-Regal.png';
import whoWeAreImage from '../assets/who we are.png';

export default function Home() {
    const navigate = useNavigate();
    return (
        <main className="relative font-sans text-black bg-[#F2C744] overflow-hidden min-h-screen">

            <section className="w-full px-4 md:px-0 py-6 md:py-5 bg-[#F2C744]">
                {/* Row: Logo + Text + Image */}
                <div className="flex flex-col md:flex-row pl-2 items-center justify-between gap-6 md:gap-6">
                    <div className='flex flex-col w-screen'>
                        {/* Left: Logo + Tagline */}
                        <div className="flex sm:flex-row md:flex-col-2 items-center gap-2 justify-between ">
                            <div className='flex flex-col  w-1/2'>
                                <div className='flex flex-row justify-between  w-screen md:w-full'>
                                    <img
                                        src={bottleLogo}
                                        loading="lazy"
                                        alt="Logo"
                                        className="h-24 md:h-48 object-contain mt-4 "
                                    />
                                    {/* mobile */}
                                    <div className="flex md:hidden flex-col text-right justify-end pr-2 ">
                                        <h2 className="text-lg md:text-[64px] font-caprasimo text-amber-900">
                                            Meet
                                        </h2>
                                        <h2 className="text-xl md:text-[64px] font-caprasimo text-amber-900 -mt-1">
                                            The Store That
                                        </h2>
                                    </div>
                                </div>
                                {/* web */}
                                <div className="md:flex flex-col text-right hidden ">
                                    <h2 className="text-lg md:text-[64px] font-caprasimo text-amber-900">
                                        Meet
                                    </h2>
                                    <h2 className="text-xl md:text-[64px] font-caprasimo text-amber-900 -mt-1">
                                        The Store That
                                    </h2>
                                </div>
                                {/* Marquee Text */}
                                <div className="hidden md:flex overflow-hidden  py-2">
                                    <motion.div
                                        className="whitespace-nowrap font-extrabold font-carlito"
                                        initial={{ x: '100%' }}
                                        animate={{ x: '-100%' }}
                                        transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
                                    >
                                        <h1 className='font-carlito sm:text-[36px] md:text-[116px] '>   YOU NEEDS! YOU LOVE! YOU LIKE! YOU NEEDS! YOU LOVE! YOU LIKE! </h1>
                                    </motion.div>
                                </div>
                                {/* Icons Row  */}
                                <div className="mt-6 overflow-x-auto hidden md:flex items-center justify-center">
                                    <div className="inline-flex gap-4 px-1">
                                        {[icon1, icon2, icon3, icon4, icon5, icon6].map((icon, idx) => (
                                            <div
                                                key={idx}
                                                className="min-w-[60px] min-h-[60px] border-2 border-black p-3 rounded-lg shadow-md flex items-center justify-center"
                                            >
                                                <img
                                                    src={icon}
                                                    loading="lazy"
                                                    alt={`icon-${idx}`}
                                                    className="md:h-28 md:w-28 object-contain"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className=' hidden md:flex w-screen'>
                                {/* Right: Shop Image */}
                                <div className="w-full md:w-auto">
                                    <img
                                        src={shopImage}
                                        loading="lazy"
                                        alt="Storefront"
                                        className="md:[120px] h-auto object-contain"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Mobile */}
                        <div className='w-screen flex flex-row md:hidden '>
                            {/* Marquee Text */}
                            <div className="flex md:hidden overflow-hidden w-1/2 items-center justify-center">
                                <motion.div
                                    className="whitespace-nowrap font-extrabold font-carlito"
                                    initial={{ x: '100%' }}
                                    animate={{ x: '-100%' }}
                                    transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
                                >
                                    <h1 className='font-carlito text-[70px] '>   YOU NEEDS! YOU LOVE! YOU LIKE! YOU NEEDS! YOU LOVE! YOU LIKE! </h1>
                                </motion.div>
                            </div>
                            <div className='flex md:hidden'>
                                {/* Right: Shop Image */}
                                <div className="w-full md:w-auto">
                                    <img
                                        src={shopImage}
                                        loading="lazy"
                                        alt="Storefront"
                                        className="w-[237px]  object-contain"
                                    />
                                </div>

                            </div>
                        </div>

                    </div>


                </div>

                {/* Mobile Icons Row  */}
                <div className="mt-6 overflow-x-auto md:hidden scrollbar-hide">
                    <div className="inline-flex gap-4 px-1">
                        {[icon1, icon2, icon3, icon4, icon5, icon6].map((icon, idx) => (
                            <div
                                key={idx}
                                className="min-w-[90px] min-h-[90px] border-2 border-black p-3 rounded-lg shadow-md flex items-center justify-center"
                            >
                                <img
                                    src={icon}
                                    loading="lazy"
                                    alt={`icon-${idx}`}
                                    className="md:h-32 md:w-32 object-contain"
                                />
                            </div>
                        ))}
                    </div>
                </div>

            </section>


            {/* Brands Section */}
            <section className="bg-[#FFE48A] py-10">
                <div className="max-w-screen-xl mx-auto px-6 text-center">
                    <h2 className="text-[100px] font-medium font-cantora text-amber-900 mt-5">Brands</h2>
                    <p className="text-[40px] font-carlito text-amber-900 mb-10">we work with</p>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-10 gap-x-6 items-center justify-items-center">
                        <img loading="lazy" src={johnnieWalker} alt="Johnnie Walker" className="h-20 max-w-[180px] object-contain" />
                        <img loading="lazy" src={glenfiddich} alt="Glenfiddich" className="h-30 max-w-[180px] object-contain" />
                        <img loading="lazy" src={chivasRegal} alt="Chivas Regal" className="h-20 max-w-[180px] object-contain" />
                        <img loading="lazy" src={johnnieWalker} alt="Johnnie Walker" className="h-20 max-w-[180px] object-contain" />
                        <img loading="lazy" src={glenfiddich} alt="Glenfiddich" className="h-30 max-w-[180px] object-contain" />
                        <img loading="lazy" src={johnnieWalker} alt="Johnnie Walker" className="h-20 max-w-[180px] object-contain" />
                        <img loading="lazy" src={johnnieWalker} alt="Johnnie Walker" className="h-20 max-w-[180px] object-contain" />
                        <img loading="lazy" src={chivasRegal} alt="Chivas Regal" className="h-20 max-w-[180px] object-contain" />
                    </div>
                </div>
            </section>


            {/* Featured Offers Section */}
            <section className="relative bg-[#FCD34D] text-center overflow-hidden py-24">

                {/* Full-section wave background behind everything */}
                <img
                    src={waveBackground}
                    loading="lazy"
                    alt="Wave background"
                    className="absolute inset-0 w-full h-full object-cover z-0"
                />

                {/* Section content above background */}
                <div className="relative z-10">
                    {/* Heading */}
                    <h2 className=" text-[35px] md:text-[90px] lg:text-[100px] p-2 font-extrabold text-amber-900 font-caprasimo mb-10">
                        Featured Offers
                    </h2>

                    {/* Scrollable Offers */}
                    <div className="md:p-6 p-5 w-screen justify-center items-center">
                        <div className="flex gap-6 w-full overflow-x-auto scrollbar-hide">
                            {[offer1, offer2, offer3, offer4, offer5, offer4, offer5].map((img, i) => (
                                <div
                                    key={i}
                                    className="min-w-[250px] max-w-[250px] bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer"
                                    onClick={() => navigate('/offers')}
                                >
                                    <img
                                        loading="lazy"
                                        src={img}
                                        alt={`Offer ${i + 1}`}
                                        className="w-78 h-68 object-cover"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="relative bg-[#FFFAE9] pb-5">
                <div className="relative text-center z-10">

                    <h2 className="absolute top-14 md:top-28 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[36px] sm:text-[48px] md:text-[64px] lg:text-[128px] font-caveat italic text-amber-900 z-20">
                        Who we are
                    </h2>

                    <img
                        src={whoWeAreImage}
                        loading="lazy"
                        alt="Who We Are Flow"
                        className="w-screen mt-10"
                    />
                </div>

                {/* Description Below */}
                <div className="text-center">
                    <p className="p-2 mx-auto text-[16px] sm:text-[18px] md:text-[64px] font-edu text-black leading-relaxed">
                        Discover your go-to neighborhood store for all your quick cravings and
                        essentials. From premium liquor and rich chocolates to refreshing juices,
                        ice creams, and electric cigarettes — we’ve got everything you need,
                        anytime you need it!
                    </p>
                </div>
            </section>


        </main>
    );
}
