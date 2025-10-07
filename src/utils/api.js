import axios from 'axios';

export const fetchPublicOffers = async () => {
  const response = await axios.get('https://crawford.nodekidos.com/ccsServer/offers/read.php');
  return response.data;
};

export const fetchAdminOffers = async () => {
  const response = await axios.get('https://crawford.nodekidos.com/ccsServer/offers/read.php', {
    withCredentials: true,
  });
  return response.data;
};

export const fetchOfferById = async (id) => {
  const response = await axios.get(`https://crawford.nodekidos.com/ccsServer/offers/read.php?id=${id}`, {
    withCredentials: true,
  });
  return response.data;
};

export const updateOffer = async (id, formData) => {
  formData.append("id", id); // include id if backend requires it in the payload

  const response = await axios.post(`https://crawford.nodekidos.com/ccsServer/offers/update.php?id=${id}`, formData, {
    withCredentials: true,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const loginAdmin = async (username, password) => {
  const response = await axios.post(
    "https://crawford.nodekidos.com/ccsServer/auth/login.php",
    { username, password },
    { withCredentials: true }
  );
  return response.data;
};

export const checkAdminSession = async () => {
  const res = await axios.get("https://crawford.nodekidos.com/ccsServer/utils/check-session.php", {
    withCredentials: true,
  });
  return res.data; 
};

export const logoutAdmin = async () => {
  const res = await axios.post(
    "https://crawford.nodekidos.com/ccsServer/auth/logout.php",
    {},
    { withCredentials: true }
  );
  return res.data;
};
