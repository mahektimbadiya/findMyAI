import React from "react";
import "./featuredAiAgent.scss"
import sideArrow from "../../../assets/logo/view-all-arrow.webp"
import FeatuerdAi1 from "../../../assets/images/1735797148685-cover.png"
import FeatuerdAi2 from "../../../assets/images/1720472103180-cdf81e989927f465.png"
import FeatuerdAi3 from "../../../assets/images/1726178694291-92dba230aed560fd.png"
import FeatuerdAi4 from "../../../assets/logo/1730565251102-1603b71fe534866b.png"
import FeatuerdAi5 from "../../../assets/images/1728055025770-bd4647ed7e91d6fa.jpg"
import FeatuerdAi6 from "../../../assets/images/1739043881845-hero-dark.png"
import FeatuerdAi7 from "../../../assets/images/1721883840649-3bb8bfa5fe1ea9f7.png"
import FeatuerdAi8 from "../../../assets/images/1737338582816-Screenshot2025-01-19205928.png"


import FeatuerdAi01 from "../../../assets/logo/1735797148478-lindo-sqr-logo-white.png"
import FeatuerdAi02 from "../../../assets/logo/1720472102988-73b10033a2ed48cb.jpg"
import FeatuerdAi03 from "../../../assets/logo/1726178694063-775edb1279febfb5.jpg"
import FeatuerdAi04 from "../../../assets/logo/1730565251102-1603b71fe534866b.png"
import FeatuerdAi05 from "../../../assets/logo/1728055025489-4dbb8c53bb3f7302.png"
import FeatuerdAi06 from "../../../assets/logo/1739043881549-telezenlogo1.png"
import FeatuerdAi07 from "../../../assets/logo/1721883840417-dac9344e0c6d06d6.png"
import FeatuerdAi08 from "../../../assets/logo/1737338582596-14957082.png"


export default function FeaturedAiAgent() {
    return(
        <div className="FeaturedAiAgent">
            <div className="container">
                <div className="FeatuerdAi-TitleAlignment">
                    <div className="FeatuerdAi-Title">
                        <h2>
                            <div className="before"></div>
                            Featured AI Agents
                        </h2>
                        <p>Unlock innovation with our diverse range of cutting-edge solutions</p>
                    </div>
                    <div className="FeatuerdAi-Categories-webView">
                        <div className="FeatuerdAi-webView-Alignment">
                            <p>View All</p>
                            <span>
                                <img src={sideArrow} alt="sideArrow"></img>
                            </span>
                        </div>
                    </div>
                </div>

                <div className="FeatuerdAi-Grid">
                    <div className="FeatuerdAi-GridItems">
                        <div className="FeatuerdAi-CardImage">
                            <img src={FeatuerdAi1} alt="FeatuerdAi1"></img>
                        </div>
                        <div className="FeatuerdAi-CardDetail">
                            <div className="FeatuerdAi-DetailGrid">
                                <img src={FeatuerdAi01} alt="FeatuerdAi01"></img>
                                <div>
                                    <h3>lindo.ai</h3>
                                    <p>White-label AI website builder</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="FeatuerdAi-GridItems">
                        <div className="FeatuerdAi-CardImage">
                            <img src={FeatuerdAi2} alt="FeatuerdAi2"></img>
                        </div>
                        <div className="FeatuerdAi-CardDetail">
                            <div className="FeatuerdAi-DetailGrid">
                                <img src={FeatuerdAi02} alt="FeatuerdAi02"></img>
                                <div>
                                    <h3>Synthflow AI</h3>
                                    <p>A no-code platform for creating human-like conversational AI voice agent.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="FeatuerdAi-GridItems">
                        <div className="FeatuerdAi-CardImage">
                            <img src={FeatuerdAi3} alt="FeatuerdAi3"></img>
                        </div>
                        <div className="FeatuerdAi-CardDetail">
                            <div className="FeatuerdAi-DetailGrid">
                                <img src={FeatuerdAi03} alt="FeatuerdAi03"></img>
                                <div>
                                    <h3>Jiffy.ai</h3>
                                    <p>AI-powered no-code automation platform for enterprises</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="FeatuerdAi-GridItems">
                        <div className="FeatuerdAi-CardImage">
                            <img src={FeatuerdAi4} alt="FeatuerdAi4"></img>
                        </div>
                        <div className="FeatuerdAi-CardDetail">
                            <div className="FeatuerdAi-DetailGrid">
                                <img src={FeatuerdAi04} alt="FeatuerdAi04"></img>
                                <div>
                                    <h3>Project Alice</h3>
                                    <p>Open-source agentic workflow framework with its own web UI, persistent DB and access to 20+ APIs</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="FeatuerdAi-GridItems">
                        <div className="FeatuerdAi-CardImage">
                            <img src={FeatuerdAi5} alt="FeatuerdAi5"></img>
                        </div>
                        <div className="FeatuerdAi-CardDetail">
                            <div className="FeatuerdAi-DetailGrid">
                                <img src={FeatuerdAi05} alt="FeatuerdAi05"></img>
                                <div>
                                    <h3>Mentio</h3>
                                    <p>Supercharge Your Social Media Outreach With AI Marketing Agents</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="FeatuerdAi-GridItems">
                        <div className="FeatuerdAi-CardImage">
                            <img src={FeatuerdAi6} alt="FeatuerdAi6"></img>
                        </div>
                        <div className="FeatuerdAi-CardDetail">
                            <div className="FeatuerdAi-DetailGrid">
                                <img src={FeatuerdAi06} alt="FeatuerdAi06"></img>
                                <div>
                                    <h3>Telezen Template</h3>
                                    <p>A template to build your own Voice agent SaaS build in next.js</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="FeatuerdAi-GridItems">
                        <div className="FeatuerdAi-CardImage">
                            <img src={FeatuerdAi7} alt="FeatuerdAi7"></img>
                        </div>
                        <div className="FeatuerdAi-CardDetail">
                            <div className="FeatuerdAi-DetailGrid">
                                <img src={FeatuerdAi07} alt="FeatuerdAi07"></img>
                                <div>
                                    <h3>Smol AI Developer</h3>
                                    <p>AI-powered personal developer tool that automates coding tasks with instructions</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="FeatuerdAi-GridItems">
                        <div className="FeatuerdAi-CardImage">
                            <img src={FeatuerdAi8} alt="FeatuerdAi8"></img>
                        </div>
                        <div className="FeatuerdAi-CardDetail">
                            <div className="FeatuerdAi-DetailGrid">
                                <img src={FeatuerdAi08} alt="FeatuerdAi08"></img>
                                <div>
                                    <h3>OpenAI Realtime Agents</h3>
                                    <p>Prototype multi-agent realtime voice apps in minutes using OpenAI's Realtime API</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}