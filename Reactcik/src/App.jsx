import Heading from "./Heading";
import Subject from "./Subject";
import Gallery from "./Gallery";
import VideoComponent from "./VideoComponent";
import "./App.css";
import { useState } from "react";

function App() {
    const images = ["/img1.jpg", "/img2.jpg", "/img3.jpg", "/img4.jpg"];

    const videoUrl = "https://www.youtube.com/embed/ETwdg4lvUUM";

    const [showVideo, setShowVideo] = useState(false);

    const [inputValue, setInputValue] = useState('');

    return (
        <div className="app">
            <Heading name="Wojciech Ilski" />

            <div className="inputo">
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) =>
                        setInputValue(e.target.value)
                    }
                    placeholder="wpisz cokolwiek..." />
                <p>Input Value</p>
                <p className="val">{inputValue}</p>
            </div>

            <div className="container">
                <div className="subject">
                    <Subject subjectName="Religia" />
                    <Subject subjectName="Polski" />
                    <Subject subjectName="Matematyka" />
                    <Subject subjectName="PAI" />
                    <Subject subjectName="Angielski" />
                </div>
                <div className="main">
                    <Gallery images={images} />

                    <button onClick={() => setShowVideo(true)}>Pokaż film</button>
                    {showVideo &&
                        <VideoComponent videoUrl={videoUrl} />}
                </div>
            </div>
        </div>
    );
}

export default App;