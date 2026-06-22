import React from "react";
import "./header.scss"
import findmylogo from "../../assets/logo/findmylogo.webp"
import searchIcon from "../../assets/logo/SearchIcon.webp"

export default function Header() {
    return (
        <header>
            <div className="container">
                <div className="navBar-Header-Alignment">
                    <div className="navBar-LeftContent">
                        <div className="navBar-logo">
                            <img src={findmylogo} alt="findmylogo"></img>
                        </div>
                        <div className="navBar-logo-content">
                            <p>
                                Home
                                <div className="after"></div>
                            </p>
                            <p>
                                Categories
                                <div className="after"></div>
                            </p>
                            <p>
                                AI Agents
                                <div className="after"></div>
                            </p>
                            <p>
                                GPT Store
                                <div className="after"></div>
                            </p>
                            <p>
                                Blog
                                <div className="after"></div>
                            </p>
                            <p>
                                Submit
                                <div className="after"></div>
                            </p>
                        </div>
                    </div>
                    <div className="navBar-RightContent">
                        <div className="navBar-SearchIcon">
                            <img src={searchIcon} alt="SearchIcon"></img>
                        </div>
                        <div className="navBar-ButtonAlignment">
                            <button>Sign In</button>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}