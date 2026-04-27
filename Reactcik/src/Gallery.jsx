import GalleryImage from "./GalleryImage";

function Gallery({ images }) {
    return (
        <div className="gallery">
            {images.map((img, i) => (
                <GalleryImage key={i} imgUrl={img} />
            ))}
        </div>
    );
}

export default Gallery;