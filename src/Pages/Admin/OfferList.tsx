import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Pagination from "../../components/Pagination";
import { Pencil } from "lucide-react";
import { FiPlus, FiSearch, FiTrash2 } from "react-icons/fi";
import { AiOutlinePercentage } from "react-icons/ai";
import { BiCategory, BiSolidOffer, BiCalendarAlt } from "react-icons/bi";
import { IoImagesOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { fetchAdminOffers } from "../../utils/api";
import noOffersImage from "../../assets/no-offers.png";

export default function OfferList() {
  const [currentPage, setCurrentPage] = useState(1);
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredOffers = offers.filter((offer) => {
    const search = searchTerm.toLowerCase();
    return (
      (offer.offer && offer.offer.toLowerCase().includes(search)) ||
      (offer.category && offer.category.toLowerCase().includes(search))
    );
  });

  const offersPerPage = 5;
  const indexOfLast = currentPage * offersPerPage;
  const indexOfFirst = indexOfLast - offersPerPage;
  const currentOffers = filteredOffers.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredOffers.length / offersPerPage);

  const navigate = useNavigate();

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);


  useEffect(() => {
    setLoading(true);
    fetchAdminOffers()
      .then((data) => {
        setOffers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching offers:", err);
        setError(true);
        setLoading(false);
      });
  }, []);

  const handleDeleteClick = (offer) => {
    setSelectedOffer(offer);
  };

  const handleDeleteConfirm = () => {
    if (selectedOffer) {
      const updatedOffers = offers.filter((o) => o.id !== selectedOffer.id);
      setOffers(updatedOffers);
      setSelectedOffer(null);
    }
  };

  const handleCancel = () => {
    setSelectedOffer(null);
  };

  return (
    <div className="flex font-sans bg-[#F2C744] min-h-screen w-full">
      <Sidebar />
      <main className="flex-1 px-2 sm:px-4 py-2 sm:py-4">
        <h1 className="text-right font-capriola text-lg sm:text-[36px] mb-2 sm:mb-6">Admin</h1>
        <div className="flex flex-col sm:flex-row items-center justify-between p-2 sm:mb-4 w-full ">
          <h1 className="lg:text-[60px] md:text-[50px] sm:text-[50px] text-left font-bold font-capriola text-[#482F11] w-full">
            All Offer
          </h1>
          <div className="flex items-center w-full justify-end">
            <div className="ml-2 sm:ml-4">
              <div className="block sm:hidden">
                <div
                  className="flex items-center justify-center w-5 h-5 border rounded-[8px] cursor-pointer"
                  onClick={() => navigate("/admin/offers/add")}
                >
                  <FiPlus color="black" size={16} />
                </div>
              </div>
              <div className="hidden sm:block">
                <button
                  className="px-4 py-1 bg-black text-[#F2C744] rounded-[8px] hover:bg-[#FBDF8A] hover:text-black border-2"
                  onClick={() => navigate("/admin/offers/add")}
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="flex-grow flex justify-center mb-4">
          <div className="flex items-center border border-black rounded-[32px] overflow-hidden">
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-2 sm:px-4 py-1 sm:py-2 outline-none text-sm"
            />
            <div className="flex bg-black md:p-3 p-2 rounded-tr-[32px] rounded-bl-[32px] rounded-br-[32px]">
              <button className="text-white">
                <FiSearch />
              </button>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-black" />
          </div>
        ) : error ? (
          <p className="text-center text-red-600">Failed to load offers. Try again later.</p>
        ) : offers.length === 0 ? (
          <div className="flex justify-center items-center h-64">
            <img src={noOffersImage} alt="No offers" className="w-[300px] h-auto" />
          </div>
        ) : (
          <>
            <div className="block sm:hidden">
              <div className="grid grid-cols-2 gap-2">
                {currentOffers.map((offer) =>
                (
                  <div key={offer.id} className="bg-[#F2C744] p-2 rounded-[15px] pt-2 w-full " >
                    <div className="flex justify-between items-start flex-row">
                      <h3 className="text-[14px] font-capriola">{offer.offer}</h3>
                      <div className="flex gap-1">
                        <Pencil className="w-4 h-4 cursor-pointer" onClick={() => navigate(`/admin/offers/edit/${offer.id}`)} />
                        <FiTrash2 className="w-4 h-4 cursor-pointer text-black" onClick={() => handleDeleteClick(offer)} />
                      </div>
                    </div>
                    <div className="w-full h-24 mt-1 rounded-[10px] flex items-center justify-center border border-black overflow-hidden">
                      <img src={offer.image_url} loading="lazy" alt="offer" className="h-full object-contain" />
                    </div>
                    <p className="text-[15px] font-carlito mt-1 line-clamp-3">
                      {offer.description} </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden sm:block">
              <div className="overflow-x-auto rounded-[15px]">
                <table className="w-full table-fixed text-left border border-black bg-[#FFEB99] rounded-[15px]">
                  <thead>
                    <tr className="font-capriola lg:text-[20px] md:text-[15px]">
                      <th className="p-2 w-[5%]">
                        <div className="flex flex-row gap-2 items-center">
                          <AiOutlinePercentage className="ml-1 text-base sm:text-lg" />
                        </div>
                      </th>
                      <th className="p-2 w-[5%]"> <div className="flex flex-row gap-2 items-center"> OFD </div></th>
                      <th className="p-2 w-[20%]"> <div className="flex flex-row gap-2 items-center"> Offer <BiSolidOffer /> </div></th>
                      <th className="p-2 w-[15%]"> <div className="flex flex-row gap-2 items-center">  Category <BiCategory /> </div> </th>
                      <th className="p-2 w-[15%]"> <div className="flex flex-row gap-2 items-center"> Expiry <BiCalendarAlt /> </div></th>
                      <th className="p-2 w-[20%]"> <div className="flex flex-row gap-2 items-center"> Image <IoImagesOutline /> </div></th>
                      <th className="p-2 w-[30%]"> <div className="flex flex-row gap-2 items-center"> Description </div></th>
                      <th className="p-2 w-[10%]"> <div className="flex flex-row gap-2 items-center"> Action </div></th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentOffers.map((offer) => {
                      const isExpired = offer.expiry_date && new Date(offer.expiry_date) < new Date();
                      return (
                      <tr key={offer.id} className={`border border-black lg:text-[20px] md:text-[15px] font-carlito justify-center items-center ${isExpired ? 'bg-red-200' : ''}`}>
                        <td className="p-2">{offer.percentage}</td>
                        <td className="p-2">{offer.sort_order}</td>
                        <td className="p-2">{offer.offer}</td>
                        <td className="p-2">{offer.category}</td>
                        <td className="p-2">{offer.expiry_date} {isExpired && <span className="text-red-500 font-bold">Expired</span>}</td>
                        <td className="p-2">
                          <img src={offer.image_url} loading="lazy" alt="offer" className="h-10 object-contain mx-auto" />
                        </td>
                        <td className="p-2">{offer.description}</td>
                        <td className="p-2 flex gap-2 items-center justify-center">
                          <Pencil
                            className="w-4 h-4 cursor-pointer"
                            onClick={() => navigate(`/admin/offers/edit/${offer.id}`)}
                          />
                          <FiTrash2
                            className="w-4 h-4 cursor-pointer text-black"
                            onClick={() => handleDeleteClick(offer)}
                          />
                        </td>
                      </tr>
                    )})}
                  </tbody>
                </table>
              </div>
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(page) => setCurrentPage(page)}
            />
          </>
        )}

        {/* Delete Modal */}
        {selectedOffer && (
          <div className="fixed inset-0 bg-opacity-50 backdrop-blur-xs flex items-center justify-center w-screen h-screen z-50">
            <div className="w-[250px] md:w-[450px] h-[150px] sm:h-[200px] mx-auto bg-[#F2C744] rounded-[25px] shadow-lg border-1">
              <h1 className="text-[18px] sm:text-[24px] font-bold font-capriola bg-[#FBDF8A] text-center text-[#482F11] p-2 rounded-tr-[25px] rounded-tl-[25px] mb-2 sm:mb-4">
                Confirm Delete
              </h1>
              <div className="mb-2 sm:mb-6">
                <p className="text-center text-sm sm:text-lg font-capriola text-black">
                  Are you sure you want to delete the offer?
                </p>
              </div>
              <div className="flex justify-center gap-4 sm:gap-25 w-full pl-0">
                <button
                  onClick={handleCancel}
                  className="px-4 sm:px-6 py-1 sm:py-2 bg-[#F2C744] text-black rounded-[10px] hover:bg-[#FBDF8A] border-2"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteConfirm}
                  className="px-4 sm:px-6 py-1 sm:py-2 bg-black text-[#F2C744] rounded-[10px] hover:bg-[#FBDF8A] hover:text-black border-2"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
