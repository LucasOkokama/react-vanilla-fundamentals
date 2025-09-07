import { useEffect, useState, useRef, useCallback } from 'react';
import { useInView } from 'react-intersection-observer';
import { fetchNewImages } from '../services/fetchImageService';

export const useInfiniteScroll = () => {
  const [images, setImages] = useState([]);
  const [lastLoadedPage, setLastLoadedPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const prevInView = useRef(false);
  const { ref, inView } = useInView({ threshold: 1 });

  const loadImages = useCallback(async (page, limit) => {
    setLoading(true);
    const newImages = await fetchNewImages(page, limit);
    setImages(prev => [...prev, ...newImages]);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadImages(lastLoadedPage, 6);
  }, []);

  useEffect(() => {
    if (prevInView.current) loadImages(lastLoadedPage, 6);
  }, [lastLoadedPage]);

  useEffect(() => {
    if (inView && !prevInView.current && !loading) {
      setLastLoadedPage(prev => prev + 1);
    }
    prevInView.current = inView;
  }, [inView, loading]);

  return {
    images,
    ref,
  };
};
