import React from "react";
import "./aiCategories.scss"
import sideArrow from "../../../assets/logo/view-all-arrow.webp"
import Timage from "../../../assets/logo/T.svg"
import album from "../../../assets/logo/album.svg"
import TV from "../../../assets/logo/TV.svg"
import music from "../../../assets/logo/music.svg"
import film from "../../../assets/logo/film.svg"
import bloc from "../../../assets/logo/Bloc.svg"
import bag from "../../../assets/logo/bag.svg"
import box from "../../../assets/logo/4box.svg"


export default function AiCategories() {
    return(
        <div className="AiCategories">
            <div className="container">
                <div className="AiCategories-TitleAlign">
                    <div className="AiCategories-Title">
                        <h2>
                            <div className="before"></div>
                             AI Tool Categories
                        </h2>
                        <p>Unlock innovation with our diverse range of cutting-edge solutions </p>
                    </div>
                    <div className="AiCategories-webView">
                        <div className="AiCategories-webViewAlign">
                            <p>View All</p>
                            <span>
                                <img src={sideArrow} alt="sideArrow"></img>
                            </span>
                        </div>
                    </div>
                </div>
                <div className="AiCategories-Grid">
                    <div className="AiCategories-GridItems">
                        <div className="AiCategories-TopIconBox">
                            <div className="AiCategories-IconAlign">
                                <img src={Timage} alt="Timage"></img>
                            </div>
                        </div>
                        <h3>Text</h3>
                        <p>Explore Ai Tool Categories: Unlock innovation with our diverse range of cutting-edge solutions</p>
                    </div>
                    <div className="AiCategories-GridItems">
                        <div className="AiCategories-TopIconBox">
                            <div className="AiCategories-IconAlign">
                                <img src={album} alt="Timage"></img>
                            </div>
                        </div>
                        <h3>Image</h3>
                        <p>Explore Ai Tool Categories: Unlock innovation with our diverse range of cutting-edge solutions</p>
                    </div>
                    <div className="AiCategories-GridItems">
                        <div className="AiCategories-TopIconBox">
                            <div className="AiCategories-IconAlign">
                                <img src={TV} alt="TV"></img>
                            </div>
                        </div>
                        <h3>Code</h3>
                        <p>Explore Ai Tool Categories: Unlock innovation with our diverse range of cutting-edge solutions</p>
                    </div>
                    <div className="AiCategories-GridItems">
                        <div className="AiCategories-TopIconBox">
                            <div className="AiCategories-IconAlign">
                                <img src={music} alt="music"></img>
                            </div>
                        </div>
                        <h3>Audio</h3>
                        <p>Explore Ai Tool Categories: Unlock innovation with our diverse range of cutting-edge solutions</p>
                    </div>
                    <div className="AiCategories-GridItems">
                        <div className="AiCategories-TopIconBox">
                            <div className="AiCategories-IconAlign">
                                <img src={film} alt="film"></img>
                            </div>
                        </div>
                        <h3>Video</h3>
                        <p>Explore Ai Tool Categories: Unlock innovation with our diverse range of cutting-edge solutions</p>
                    </div>
                    <div className="AiCategories-GridItems">
                        <div className="AiCategories-TopIconBox">
                            <div className="AiCategories-IconAlign">
                                <img src={bloc} alt="bloc"></img>
                            </div>
                        </div>
                        <h3>3D</h3>
                        <p>Explore Ai Tool Categories: Unlock innovation with our diverse range of cutting-edge solutions</p>
                    </div>
                    <div className="AiCategories-GridItems">
                        <div className="AiCategories-TopIconBox">
                            <div className="AiCategories-IconAlign">
                                <img src={bag} alt="bag"></img>
                            </div>
                        </div>
                        <h3>Business</h3>
                        <p>Explore Ai Tool Categories: Unlock innovation with our diverse range of cutting-edge solutions</p>
                    </div>
                    <div className="AiCategories-GridItems">
                        <div className="AiCategories-TopIconBox">
                            <div className="AiCategories-IconAlign">
                                <img src={box} alt="4box"></img>
                            </div>
                        </div>
                        <h3>Other</h3>
                        <p>Explore Ai Tool Categories: Unlock innovation with our diverse range of cutting-edge solutions</p>
                    </div>
                </div>
            </div>
        </div>
    )
}