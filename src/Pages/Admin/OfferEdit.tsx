import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  BiSolidOffer, BiCategory, BiCalendarAlt
} from "react-icons/bi";
import {
  IoImagesOutline
} from "react-icons/io5";
import {
  TbFileDescription
} from "react-icons/tb";
import {
  AiOutlinePercentage
} from "react-icons/ai";
import { fetchOfferById, updateOffer } from "../../utils/api";
import { RiListUnordered } from "react-icons/ri";

export default function EditOffer() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false)
  const [percentage, setPercentage] = useState("");
  const [order, setOrder] = useState("");
  const [offer, setOffer] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [category, setCategory] = useState("");
  const [offers, setOffers] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [expiryDate, setExpiryDate] = useState("");

  useEffect(() => {
    setLoading(true);
    fetchOfferById(id)
      .then((data) => {
        setPercentage(data.percentage || "");
        setOrder(data.sort_order || "");
        setOffer(data.offer || "");
        setDescription(data.description || "");
        setCategory(data.category || "");
        setOffers(data.offers || "");
        setImageUrl(data.image_url || "");
        setExpiryDate(data.expiry_date || "");
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching offer:", err);
        setLoading(false);
      });
  }, [id]);

  const handleImageChange = (e) => {
    if (e.target.files) {
      setImage(e.target.files[0]);
    }
  };

  const handleSubmit = (e) => {
    setUpdating(true);
    e.preventDefault();
    const formData = new FormData();
    formData.append("percentage", percentage);
    formData.append("sort_order", order);
    formData.append("offer", offer);
    formData.append("description", description);
    formData.append("category", category);
    formData.append("expiry_date", expiryDate);
    if (image) formData.append("image", image);

    updateOffer(id, formData)
      .then(() => {
        setUpdating(false)
        navigate("/admin/offers")
      })
      .catch((err) => console.error("Error updating offer:", err));
  };

  if (loading) {
    return (
      <div className="bg-[#fef400] h-screen flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-black" />
      </div>
    );
  }

  return (
    <div className="bg-[#fef400] p-2 sm:p-4 h-full md:h-screen flex items-center justify-center w-screen">
      <div className="w-full max-w-4xl">
        <div className="relative flex flex-col sm:flex-row justify-between items-start mb-2 sm:mb-4">
          <div>
            <img src="/logo.png" alt="Crawford Convenience Store" className="h-12 sm:h-16" />
          </div>
          <h1 className="sm:text-[30px] font-bold font-capriola text-[#482F11] pt-2 sm:pt-4 pr-2 sm:pr-[10%]">
            Edit Offer
          </h1>
          <span className="text-base sm:text-lg font-semibold absolute top-0 right-0 sm:static">
            Admin
          </span>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-4 md:gap-x-8 pr-2 md:pr-6 pl-2 md:pl-6 border-black border-2 rounded-tr-[45px] rounded-br-[15px] rounded-bl-[15px] rounded-tl-[11px] md:border-0 min-w-[120px]"
        >
          <div className="mb-2 mt-3 font-capriola">
            <label className="flex items-center text-sm sm:text-lg font-normal text-left" htmlFor="percentage">
              <span>Percentage</span>
              <AiOutlinePercentage className="ml-1 text-base sm:text-lg" />
            </label>
            <input
              id="percentage"
              type="number"
              value={percentage}
              onChange={(e) => setPercentage(e.target.value)}
              className="w-full px-2 sm:px-4 py-1 sm:py-2 border-2 border-black rounded-md mt-1 sm:mt-2"
              required
            />
          </div>

          <div className="mb-2 mt-3 font-capriola">
            <label className="flex items-center text-sm sm:text-lg font-normal text-left" htmlFor="order">
              <span>Order</span>
              <RiListUnordered className="ml-1 text-base sm:text-lg" />
            </label>
            <input
              id="order"
              type="number"
              value={order}
              onChange={(e) => setOrder(e.target.value)}
              className="w-full px-2 sm:px-4 py-1 sm:py-2 border-2 border-black rounded-md mt-1 sm:mt-2"
              required
            />
          </div>

          <div className="mb-2 font-capriola">
            <label className="flex items-center text-sm sm:text-lg font-normal text-left" htmlFor="offer">
              <span>Offers</span>
              <BiSolidOffer className="ml-1 text-base sm:text-lg" />
            </label>
            <input
              id="offer"
              type="text"
              value={offer}
              onChange={(e) => setOffer(e.target.value)}
              className="w-full px-2 sm:px-4 py-1 sm:py-2 border-2 border-black rounded-md mt-1 sm:mt-2"
              required
            />
          </div>

          <div className="mb-2 font-capriola">
            <label className="flex items-center text-sm sm:text-lg font-normal text-left" htmlFor="category">
              <span>Category</span>
              <BiCategory className="ml-1 text-base sm:text-lg" />
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-2 sm:px-4 py-1 sm:py-2 border-2 border-black rounded-md mt-1 sm:mt-2"
              required
            >
              <option value="">Select Category</option>
              <option value="special offer">Special offer</option>
              <option value="sprite">Sprite</option>
              <option value="cigarette">Cigarette</option>
              <option value="wine">Wine</option>
              <option value="chocolates">Chocolates</option>
              <option value="ice cream">Ice Cream</option>
              <option value="electronics">Electronics</option>
            </select>
          </div>

          {/* Expiry Date Input */}
          <div className="mb-2 font-capriola">
            <label className="flex items-center text-sm sm:text-lg font-normal text-left" htmlFor="expiryDate">
              <span>Expiry Date</span>
              <BiCalendarAlt className="ml-1 text-base sm:text-lg" />
            </label>
            <input
              id="expiryDate"
              type="date"
              value={expiryDate}
              onChange={(e) => setExpiryDate(e.target.value)}
              className="w-full px-2 sm:px-4 py-1 sm:py-2 border-2 border-black rounded-md mt-1 sm:mt-2"
            />
          </div>

          {/* Show current image if exists */}
          <div className="mb-2 col-span-full font-capriola">
            <label className="flex items-center text-sm sm:text-lg font-normal text-left" htmlFor="image">
              <span>Image</span>
              <IoImagesOutline className="ml-1 text-base sm:text-lg" />
            </label>
            {image === null && imageUrl && (
              <img
                src={imageUrl}
                alt="Current"
                className="w-[100px] h-auto mt-2 rounded-md border border-black"
              />
            )}
            <input
              id="image"
              type="file"
              onChange={handleImageChange}
              className="w-full px-2 sm:px-4 py-1 sm:py-2 border-2 border-black rounded-md mt-1 sm:mt-2 cursor-pointer"
            />
            {image && <p className="mt-1 text-sm">{image.name}</p>}
          </div>

          <div className="mb-2 col-span-full font-capriola">
            <label className="flex items-center text-sm sm:text-lg font-normal text-left" htmlFor="description">
              <span>Description</span>
              <TbFileDescription className="ml-1 text-base sm:text-lg" />
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-2 sm:px-4 py-1 sm:py-2 border-2 border-black rounded-md mt-1 sm:mt-2"
              rows={3}
              required
            />
          </div>

          <div className="flex justify-center items-center col-span-full mb-2 gap-2 sm:gap-6 font-capriola">
            <button
              type="button"
              onClick={() => navigate("/admin/offers")}
              className="px-3 sm:px-5 py-1 sm:py-2 w-full sm:w-[120px] h-8 sm:h-10 rounded-[10px] bg-[#F2C744] border-2 border-black text-black hover:bg-[#FBDF8A]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-3 sm:px-5 py-1 sm:py-2 w-full sm:w-[120px] h-8 sm:h-10 rounded-[10px] bg-black text-[#F2C744] hover:bg-[#FBDF8A] hover:text-black border-2"
            >
              {updating ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
