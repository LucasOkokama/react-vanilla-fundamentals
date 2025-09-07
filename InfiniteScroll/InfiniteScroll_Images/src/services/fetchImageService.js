import axios from 'axios';

export const fetchNewImages = async (page, limit = 8) => {
  const response = await axios.get(
    `https://picsum.photos/v2/list?page=${page}&limit=${limit}`
  );
  return response.status === 200 ? response.data : [];
};
