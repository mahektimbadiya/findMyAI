import React from "react";
import "./exploreGPT.scss"
import GPT1 from "../../../assets/images/global-design-insight-1715141044654.png"
import GPT2 from "../../../assets/images/navi-theory-of-change-developer-1715168499143.png"
import GPT3 from "../../../assets/images/coldcase-investigation-1715141146050.png"
import GPT4 from "../../../assets/images/pharaohs-chronicler-1715141052584.png"
import GPT5 from "../../../assets/images/ai-film-critic-1715159425547.png"
import GPT6 from "../../../assets/images/vatican-historian-1715141787174.png"
import range from "../../../assets/logo/range-icon-white.webp"


export default function ExploreGPT() {
    return(
        <div className="ExploreGPTTools">
            <div className="container">
                <div className="ExploreGPT-Title">
                    <div>
                        <h2>
                            <div className="before"></div>
                            Explore GPT's
                        </h2>
                        <p>Simplify Complexity with Explore GPT: Your Path to Effortless Understanding.</p>
                    </div>
                </div>
                <div className="ExploreGPT-Grid">
                    <div className="ExploreGPT-CardBox">
                        <div className="ExploreGPT-CardBoxGrid">
                            <div className="ExploreGPT-CardImg">
                                <img src={GPT1} alt="gpt1"></img>
                            </div>
                            <div className="ExploeGPT-cardDetails">
                                <div>
                                    <div>
                                        <h3>Global Design Insight</h3>
                                        <span>research</span>
                                    </div>
                                    <p>Global, respectful expert on design trends and color psychology.</p>
                                </div>
                                <div className="ExploreGPT-CardBottomDetail">
                                    <span>@HIROYO MORITA</span>
                                    <div className="ExploreGPT-StraAlign">
                                        <img src={range} alt="range"></img>
                                        <span>10</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="ExploreGPT-CardBox">
                        <div className="ExploreGPT-CardBoxGrid">
                            <div className="ExploreGPT-CardImg">
                                <img src={GPT2} alt="gpt2"></img>
                            </div>
                            <div className="ExploeGPT-cardDetails">
                                <div>
                                    <div>
                                        <h3>Navi | Theory of Change Developer</h3>
                                        <span>research</span>
                                    </div>
                                    <p>Analytical guide for creating impactful, logical theories of change</p>
                                </div>
                                <div className="ExploreGPT-CardBottomDetail">
                                    <span>@navi-insights.com</span>
                                    <div className="ExploreGPT-StraAlign">
                                        <img src={range} alt="range"></img>
                                        <span>10</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="ExploreGPT-CardBox">
                        <div className="ExploreGPT-CardBoxGrid">
                            <div className="ExploreGPT-CardImg">
                                <img src={GPT3} alt="gpt3"></img>
                            </div>
                            <div className="ExploeGPT-cardDetails">
                                <div>
                                    <div>
                                        <h3>ColdCase Investigation</h3>
                                        <span>research</span>
                                    </div>
                                    <p>Become a detective and solve crimes</p>
                                </div>
                                <div className="ExploreGPT-CardBottomDetail">
                                    <span>@CRISAFULLI CARMELO</span>
                                    <div className="ExploreGPT-StraAlign">
                                        <img src={range} alt="range"></img>
                                        <span>10</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="ExploreGPT-CardBox">
                        <div className="ExploreGPT-CardBoxGrid">
                            <div className="ExploreGPT-CardImg">
                                <img src={GPT4} alt="gpt4"></img>
                            </div>
                            <div className="ExploeGPT-cardDetails">
                                <div>
                                    <div>
                                        <h3>Pharaoh's Chronicler</h3>
                                        <span>research</span>
                                    </div>
                                    <p>Egypt history expert, starting with overviews, then deeper insights. Also knowledgeable in Egyptian Mythology.</p>
                                </div>
                                <div className="ExploreGPT-CardBottomDetail">
                                    <span>@VALENTIN SARIÄ</span>
                                    <div className="ExploreGPT-StraAlign">
                                        <img src={range} alt="range"></img>
                                        <span>10</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="ExploreGPT-CardBox">
                        <div className="ExploreGPT-CardBoxGrid">
                            <div className="ExploreGPT-CardImg">
                                <img src={GPT5} alt="gpt5"></img>
                            </div>
                            <div className="ExploeGPT-cardDetails">
                                <div>
                                    <div>
                                        <h3>AI Film Critic</h3>
                                        <span>research</span>
                                    </div>
                                    <p>Analyzes movies, provides commentary on technique and storytelling.</p>
                                </div>
                                <div className="ExploreGPT-CardBottomDetail">
                                    <span>@zezhou lin</span>
                                    <div className="ExploreGPT-StraAlign">
                                        <img src={range} alt="range"></img>
                                        <span>10</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="ExploreGPT-CardBox">
                        <div className="ExploreGPT-CardBoxGrid">
                            <div className="ExploreGPT-CardImg">
                                <img src={GPT6} alt="gpt6"></img>
                            </div>
                            <div className="ExploeGPT-cardDetails">
                                <div>
                                    <div>
                                        <h3>Vatican Historian</h3>
                                        <span>research</span>
                                    </div>
                                    <p>Expert on Vatican history, casual yet professional, often referencing 'Vatican: Sanctuary of Secrets'</p>
                                </div>
                                <div className="ExploreGPT-CardBottomDetail">
                                    <span>@VALENTIN SARIÄ`</span>
                                    <div className="ExploreGPT-StraAlign">
                                        <img src={range} alt="range"></img>
                                        <span>10</span>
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