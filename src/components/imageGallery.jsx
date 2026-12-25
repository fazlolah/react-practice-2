
function ImageGallery({ images }) {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {images?.map(image => (
            <a target="_blank" href={image.urls.full}>
                <img
                    key={image.id}
                    src={image.urls.small}
                    alt={image.alt}
                    className="w-full h-64 object-cover rounded"
                />
            </a>
            ))}
        </div>
    )
}

export default ImageGallery
