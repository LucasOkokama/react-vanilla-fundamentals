import React, { useState, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';

const LazyUnloadImage = ({ img, onLoad }) => {
  const [loaded, setLoaded] = useState(false);
  const { ref, inView } = useInView({
    threshold: 0.05,
    rootMargin: '1000px 0px 1000px 0px',
  });

  useEffect(() => {
    if (inView) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [inView]);

  return (
    <div
      ref={ref}
      style={{
        width: '100%',
        height: '350px',
        borderRadius: '12px',
        overflow: 'hidden',
        position: 'relative',
        backgroundColor: '#eee',
      }}
    >
      {loaded && (
        <img
          src={img.download_url}
          alt={img.id}
          loading="lazy"
          onLoad={onLoad}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            position: 'absolute',
            top: 0,
            left: 0,
          }}
        />
      )}
    </div>
  );
};

export default LazyUnloadImage;
