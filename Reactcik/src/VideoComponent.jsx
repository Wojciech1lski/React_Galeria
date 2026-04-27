function VideoComponent({ videoUrl }) {
    return (
        <div className="video">
            <iframe
                src={videoUrl}
                title="video"
                allowFullScreen>
            </iframe>
        </div>
    );
}

export default VideoComponent;