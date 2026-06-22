import React from "react";
import "./agentCategories.scss"
import sideArrow from "../../../assets/logo/view-all-arrow.webp"
// import gearlogo from "../../../assets/logo/gearlogo.svg"

export default function AgentCategories() {
    return (
        <div className="AiAgent-Categories">
            <div className="container">
                <div className="AiAgent-Categories-titleAlignment">
                    <div className="AiAgent-title">
                        <div>
                            <h2>
                                <div className="before"></div>
                                Explore AI Agent Categories
                            </h2>
                            <p>Present various categories such as Customer Service, Marketing, Sales, Coding, and more.</p>
                        </div>
                    </div>
                    <div className="AiAgent-Categories-webView">
                        <div className="AiAgent-webView-Alignment">
                            <p>View All Categories</p>
                            <span>
                                <img src={sideArrow} alt="sideArrow"></img>
                            </span>
                        </div>
                    </div>
                </div>
                <div>
                    <div className="AiAgent-Grid">
                        <div className="AiAgent-GridItem">
                            <div className="AiAgent-topBoxIcon">
                                <div className="AiAgent-topBoxIcon-Alignment">
                                    {/* <img src={gearlogo} alt="gearlogo"></img> */}
                                </div>
                            </div>
                            <h3>Productivity</h3>
                        </div>
                        <div className="AiAgent-GridItem">
                            <div className="AiAgent-topBoxIcon">
                                <div className="AiAgent-topBoxIcon-Alignment"></div>
                            </div>
                            <h3>Customer Services</h3>
                        </div>
                        <div className="AiAgent-GridItem">
                            <div className="AiAgent-topBoxIcon">
                                <div className="AiAgent-topBoxIcon-Alignment"></div>
                            </div>
                            <h3>Personal Assistant</h3>
                        </div>
                        <div className="AiAgent-GridItem">
                            <div className="AiAgent-topBoxIcon">
                                <div className="AiAgent-topBoxIcon-Alignment"></div>
                            </div>
                            <h3>Data Analysis</h3>
                        </div>
                        <div className="AiAgent-GridItem">
                            <div className="AiAgent-topBoxIcon">
                                <div className="AiAgent-topBoxIcon-Alignment"></div>
                            </div>
                            <h3>Content Creation</h3>
                        </div>
                        <div className="AiAgent-GridItem">
                            <div className="AiAgent-topBoxIcon">
                                <div className="AiAgent-topBoxIcon-Alignment"></div>
                            </div>
                            <h3>Lead Generation</h3>
                        </div>
                        <div className="AiAgent-GridItem">
                            <div className="AiAgent-topBoxIcon">
                                <div className="AiAgent-topBoxIcon-Alignment"></div>
                            </div>
                            <h3>Education</h3>
                        </div>
                        <div className="AiAgent-GridItem">
                            <div className="AiAgent-topBoxIcon">
                                <div className="AiAgent-topBoxIcon-Alignment"></div>
                            </div>
                            <h3>Security</h3>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}