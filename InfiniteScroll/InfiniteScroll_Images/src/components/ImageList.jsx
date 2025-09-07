import { useState } from 'react';
import LazyUnloadImage from './LazyUnloadImage ';

const ImageList = ({ images }) => {
  const [loadedImages, setLoadedImages] = useState({});

  const handleImageLoad = id => {
    setLoadedImages(prev => ({ ...prev, [id]: true }));
  };

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '16px',
        minHeight: '800px',
      }}
    >
      {images.map(img => (
        <LazyUnloadImage
          key={img.id}
          img={img}
          onLoad={() => handleImageLoad(img.id)}
        />
      ))}
    </div>
  );
};

export default ImageList;
