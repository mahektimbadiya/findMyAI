import React from "react";
import "./cardSection.scss"
import SEOJuice from "../../../assets/images/SEOJuice.webp"
import SEOJuicelogo from "../../../assets/logo/SEOJuice.png"
import CharacterAI from "../../../assets/images/Character AI.webp"
import CharacterAIlogo from "../../../assets/images/Character AI logo.png"
import FoxyAI from "../../../assets/images/Foxy AI.webp"
import FoxyAIlogo from "../../../assets/images/Foxy AI logo.webp"
import MiniAiLive from "../../../assets/images/MiniAiLive.webp"
import MiniAiLivelogo from "../../../assets/images/MiniAiLivelogo.webp"
import Upmetrics from "../../../assets/images/Upmetrics.webp"
import Upmetricslogo from "../../../assets/logo/Upmetrics.jpg"
import music from "../../../assets/images/1724407401059.jpg"
import musiclogo from "../../../assets/logo/music.jpg"
import FlawlessAI from "../../../assets/images/Flawless AI.webp"
import FlawlessAIlogo from "../../../assets/logo/Flawless AI.webp"
import TLDRthis from "../../../assets/images/TLDR this.webp"
import TLDRthislogo from "../../../assets/logo/TLDR this.jpg"



export default function CardSection() {
    return(
        <div className="cardSection-Alignment">
            <div className="container">
                <div className="cardSection-Grid">
                    <div className="cardSection-GridItem odd">
                        <div>
                            <div className="cardSection-cardDesign">
                                <div className="cardDesign-Img">
                                    <div className="cardDesign-ImgAlignment">
                                        <img src={SEOJuice} alt="SEOJuice"></img>
                                    </div>
                                </div>
                                <div className="cardDesign-Detail">
                                    <div className="cardDesign-IconAlignment">
                                        <img src={SEOJuicelogo} alt="SEOJuicelogo"></img>
                                    </div>
                                    <div className="cardDesign-content">
                                        <div className="cardDesign-text">
                                            <p>SEOJuice</p>
                                        </div>
                                        <span>SEO</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="cardSection-cardDesign">
                                <div className="cardDesign-Img">
                                    <div className="cardDesign-ImgAlignment">
                                        <img src={CharacterAI} alt="CharacterAI"></img>
                                    </div>
                                </div>
                                <div className="cardDesign-Detail">
                                    <div className="cardDesign-IconAlignment">
                                        <img src={CharacterAIlogo} alt="CharacterAIlogo"></img>
                                    </div>
                                    <div className="cardDesign-content">
                                        <div className="cardDesign-text">
                                            <p>Character AI</p>
                                        </div>
                                        <span>Personalization</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="cardSection-GridItem">
                        <div>
                            <div className="cardSection-cardDesign">
                                <div className="cardDesign-Img">
                                    <div className="cardDesign-ImgAlignment">
                                        <img src={FoxyAI} alt="FoxyAI"></img>
                                    </div>
                                </div>
                                <div className="cardDesign-Detail">
                                    <div className="cardDesign-IconAlignment">
                                        <img src={FoxyAIlogo} alt="FoxyAIlogo"></img>
                                    </div>
                                    <div className="cardDesign-content">
                                        <div className="cardDesign-text">
                                            <p>Foxy AI</p>
                                        </div>
                                        <span>NSFW Character</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="cardSection-cardDesign">
                                <div className="cardDesign-Img">
                                    <div className="cardDesign-ImgAlignment">
                                        <img src={MiniAiLive} alt="MiniAiLive"></img>
                                    </div>
                                </div>
                                <div className="cardDesign-Detail">
                                    <div className="cardDesign-IconAlignment">
                                        <img src={MiniAiLivelogo} alt="MiniAiLivelogo"></img>
                                    </div>
                                    <div className="cardDesign-content">
                                        <div className="cardDesign-text">
                                            <p>MiniAiLive</p>
                                        </div>
                                        <span>Developer Tools</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="cardSection-GridItem odd">
                        <div>
                            <div className="cardSection-cardDesign">
                                <div className="cardDesign-Img">
                                    <div className="cardDesign-ImgAlignment">
                                        <img src={ Upmetrics} alt=" Upmetrics"></img>
                                    </div>
                                </div>
                                <div className="cardDesign-Detail">
                                    <div className="cardDesign-IconAlignment">
                                        <img src={Upmetricslogo} alt="Upmetricslogo"></img>
                                    </div>
                                    <div className="cardDesign-content">
                                        <div className="cardDesign-text">
                                            <p>AI Business Plan Generator - Upmetrics</p>
                                        </div>
                                        <span>Startup</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="cardSection-cardDesign">
                                <div className="cardDesign-Img">
                                    <div className="cardDesign-ImgAlignment">
                                        <img src={music} alt="music"></img>
                                    </div>
                                </div>
                                <div className="cardDesign-Detail">
                                    <div className="cardDesign-IconAlignment">
                                        <img src={musiclogo} alt="musiclogo"></img>
                                    </div>
                                    <div className="cardDesign-content">
                                        <div className="cardDesign-text">
                                            <p>Musicy</p>
                                        </div>
                                        <span>Music</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="cardSection-GridItem">
                        <div>
                            <div className="cardSection-cardDesign">
                                <div className="cardDesign-Img">
                                    <div className="cardDesign-ImgAlignment">
                                        <img src={FlawlessAI} alt="FlawlessAI"></img>
                                    </div>
                                </div>
                                <div className="cardDesign-Detail">
                                    <div className="cardDesign-IconAlignment">
                                        <img src={FlawlessAIlogo} alt="FlawlessAIlogo"></img>
                                    </div>
                                    <div className="cardDesign-content">
                                        <div className="cardDesign-text">
                                            <p>Flawless AI</p>
                                        </div>
                                        <span>Video Generator</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="cardSection-cardDesign">
                                <div className="cardDesign-Img">
                                    <div className="cardDesign-ImgAlignment">
                                        <img src={TLDRthis} alt="TLDRthis"></img>
                                    </div>
                                </div>
                                <div className="cardDesign-Detail">
                                    <div className="cardDesign-IconAlignment">
                                        <img src={TLDRthislogo} alt="TLDRthislogo"></img>
                                    </div>
                                    <div className="cardDesign-content">
                                        <div className="cardDesign-text">
                                            <p>TLDR this</p>
                                        </div>
                                        <span>Summarizer</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}