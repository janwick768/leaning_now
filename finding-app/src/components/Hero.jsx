import {useEffect, useRef}  from "react";

const Hero = () => {
    const vedioRef = useRef();

    useEffect(() => {
        if (vedioRef.current) vedioRef.current.playbackRate = 2;
    }, []);

    return (
        <section id="hero">
            <div>
                <h1>MacBook Pro</h1>
                <img src="/title.png" alt="title"/>
            </div>
            <video ref={vedioRef} src="/videos/hero.mp4" autoPlay muted playsInline >
                your video doesn't support the video
            </video>
            <button>
                Buy
            </button>
            <p>From $1599 or $399/mo for 12months</p>
        </section>
    )
}
export default Hero
