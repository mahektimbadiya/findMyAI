import React from "react";
import "./heroSection.scss"
import image1 from "../../../assets/images/Callintel.webp"
import image2 from "../../../assets/images/Dhanarthi.webp"
import image3 from "../../../assets/images/Nimora.webp"
import image4 from "../../../assets/images/BypassAI.webp"
import image5 from "../../../assets/images/AI-Studio.webp"
import image6 from "../../../assets/images/AssignmentGpt.webp"
import robotimage from "../../../assets/images/robot-image.png"
import sidelogo from "../../../assets/logo/next-arrow.webp"

export default function HeroSection() {
    return(
        <div className="HeroBanner">
            <div className="container-sm">
                <div className="HeroBanner-Relative">
                    <div className="HeroBanner-first">
                        <img src={image1} alt="image1"></img>
                        <span>Callintel</span>
                    </div>
                    <div className="HeroBanner-firstRight">
                        <img src={image2} alt="image2"></img>
                        <span>Dhanarthi</span>
                    </div>
                    <div className="HeroBanner-second">
                        <img src={image3} alt="image3"></img>
                        <span>Nimora AI</span>
                    </div>
                    <div className="HeroBanner-secondRight">
                        <img src={image4} alt="image4"></img>
                        <span>BypassAI</span>
                    </div>
                    <div className="HeroBanner-three">
                        <img src={image5} alt="image5"></img>
                        <span>AI Studio</span>
                    </div>
                    <div className="HeroBanner-threeRight">
                        <img src={image6} alt="image6"></img>
                        <span>Assignment AI</span>
                    </div>
                    <h1>Discover AI Agents for Your Business!</h1>
                    <div className="HeroBanner-dataAlign">
                        <span>Streamline Your Workflow with Our List of AI Tools / AI Agents. Find Your Perfect Solution.</span>
                    </div>
                    <div className="HeroBanner-searchbar">
                        <div className="HeroBanner-robotIcon">
                            <img src={robotimage} alt="robotimage"></img>
                        </div>
                        <textarea placeholder="Type anything… we’ll match it with the right tool for you." name="search"></textarea>
                        <div className="HeroBanner-Rightbtn">
                            <button></button>
                        </div>
                    </div>
                    <div className="HeroBanner-twobtn">
                        <div className="browser-tools">
                            <button>
                                Explore AI Agents
                                <img src={sidelogo} alt="sidelogo"></img>
                            </button>
                        </div>
                        <div className="browser-tools">
                            <button>
                                Explore AI Tools
                                <img src={sidelogo} alt="sidelogo"></img>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}