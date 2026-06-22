import React from "react";
import "./askQuestion.scss"
import plus from "../../../assets/logo/plus.webp"

export default function AskQuestion() {
    return(
        <div className="askQuestion">
            <div className="container">
                <div className="askQuestion-title">
                    <h2>
                        <div className="before"></div>
                        Frequently Asked Questions
                    </h2>
                </div>
                <div className="askQuestion-BoxAlignment">
                    <div className="askQuestion-minBox">
                        <div className="askQuestion-Header">
                            <div className="askQuestion-Text">
                                <p>01</p>
                                <p>What is the FindMyAiTool and how can it be used?</p>
                            </div>
                            <div className="askQuestion-icon">
                                <div>
                                    <img src={plus} alt="plus"></img>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="askQuestion-minBox">
                        <div className="askQuestion-Header">
                            <div className="askQuestion-Text">
                                <p>02</p>
                                <p>What are the benefits of using the FindMyAiTool?</p>
                            </div>
                            <div className="askQuestion-icon">
                                <div>
                                    <img src={plus} alt="plus"></img>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="askQuestion-minBox">
                        <div className="askQuestion-Header">
                            <div className="askQuestion-Text">
                                <p>03</p>
                                <p>How can businesses and individuals use the FindMyAiTool?</p>
                            </div>
                            <div className="askQuestion-icon">
                                <div>
                                    <img src={plus} alt="plus"></img>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="askQuestion-minBox">
                        <div className="askQuestion-Header">
                            <div className="askQuestion-Text">
                                <p>04</p>
                                <p>Is FindMyAiTool  Constantly Updated On This Website?</p>
                            </div>
                            <div className="askQuestion-icon">
                                <div>
                                    <img src={plus} alt="plus"></img>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}