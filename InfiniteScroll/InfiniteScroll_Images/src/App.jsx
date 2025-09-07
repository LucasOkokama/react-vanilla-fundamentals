import './styles/loader.css';
import ImageList from './components/ImageList';
import { useInfiniteScroll } from './hooks/useInfiniteScroll';

function App() {
  const { images, ref } = useInfiniteScroll();

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'arial',
        marginTop: '60px',
      }}
    >
      <div style={{ width: '75%', textAlign: 'center' }}>
        <h1
          style={{
            width: 'fit-content',
            display: 'inline-block',
            marginBottom: '55px',
          }}
        >
          Infinite Scroll usando o INTERSECTION OBSERVER
        </h1>

        <ImageList images={images} />

        <div
          ref={ref}
          style={{
            display: 'inline-block',
            marginTop: '40px',
            marginBottom: '60px',
          }}
        >
          <div className="loader"></div>
        </div>
      </div>
    </div>
  );
}

export default App;
