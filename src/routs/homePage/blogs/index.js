import React from "react";
import "./blogs.scss"
import sideArrow from "../../../assets/logo/view-all-arrow.webp"
import blog1 from "../../../assets/images/Best_AI_Tools_for_Presentations.webp"
import blog2 from "../../../assets/images/The_17_Best_AI_Video_Tools.webp"
import blog3 from "../../../assets/images/How_Students_and_Developers.webp"
import date1 from "../../../assets/logo/calender-icon.webp"
import pro1 from "../../../assets/images/author_dharmik_barvaliya_3fa4a3a965.jpeg"
import pro2 from "../../../assets/images/author_desai_akash_0107ffe899.jpeg"

export default function Blogs() {
    return (
        <div className="Blogs-Alignment">
            <div className="container">
                <div className="Blog-HeaderAlignment">
                    <div className="Blog-Title">
                        <div>
                            <h2>
                                <div className="before"></div>
                                Blogs
                            </h2>
                            <p>Explore AI's wonders, learn, and stay updated with our insightful AI blogs.</p>
                        </div>
                    </div>
                    <div className="Blog-ViewAll">
                        <div className="Blog-ViewAllAlign">
                            <p>View All</p>
                            <span>
                                <img src={sideArrow} alt="sideArrow"></img>
                            </span>
                        </div>
                    </div>
                </div>
                <div className="Blog-Grid">
                    <div className="BlogCard-Section">
                        <div className="BlogCard-ImgAlignment">
                            <img src={blog1} alt="blog1"></img>
                        </div>
                        <div className="BlogCard-BottomAlignment">
                            <div className="BlogCard-BottomTopAlignment">
                                <div className="BlogCard-BottomLeftAlignment">
                                    <span>AI Tools</span>
                                </div>
                                <div className="BlogCard-Datealignment">
                                    <img src={date1} alt="date1"></img>
                                    <span>Mar 17 2026</span>
                                </div>
                            </div>
                            <h3>Best AI Tools for Presentations in 2026: Create Slides in Minutes</h3>
                        </div>
                        <div className="BlogCard-ProfileDetails">
                            <div className="ProfileDetails-left">
                                <div className="ProfilePhoto">
                                    <img src={pro1} alt="pro1"></img>
                                </div>
                                <div className="ProfileName">
                                    <p>Dharmik Barvaliya </p>
                                </div>
                            </div>
                            <div className="ProfileDetail-right">
                                <p>View More</p>
                                {/* <img src={crossarrow} alt="crossarrow"></img> */}
                            </div>
                        </div>
                    </div>
                    <div className="BlogCard-Section">
                        <div className="BlogCard-ImgAlignment">
                            <img src={blog2} alt="blog2"></img>
                        </div>
                        <div className="BlogCard-BottomAlignment">
                            <div className="BlogCard-BottomTopAlignment">
                                <div className="BlogCard-BottomLeftAlignment">
                                    <span>AI Tools</span>
                                </div>
                                <div className="BlogCard-Datealignment">
                                    <img src={date1} alt="date1"></img>
                                    <span>Mar 11 2026</span>
                                </div>
                            </div>
                            <h3> The 17 Best AI Video Tools in 2026 (Free & Paid)</h3>
                        </div>
                        <div className="BlogCard-ProfileDetails">
                            <div className="ProfileDetails-left">
                                <div className="ProfilePhoto">
                                    <img src={pro2} alt="pro2"></img>
                                </div>
                                <div className="ProfileName">
                                    <p>Desai Akash  | Findmyaitool</p>
                                </div>
                            </div>
                            <div className="ProfileDetail-right">
                                <p>View More</p>
                                {/* <img src={crossarrow} alt="crossarrow"></img> */}
                            </div>
                        </div>
                    </div>
                    <div className="BlogCard-Section">
                        <div className="BlogCard-ImgAlignment">
                            <img src={blog3} alt="blog3"></img>
                        </div>
                        <div className="BlogCard-BottomAlignment">
                            <div className="BlogCard-BottomTopAlignment">
                                <div className="BlogCard-BottomLeftAlignment">
                                    <span>AI Tools</span>
                                </div>
                                <div className="BlogCard-Datealignment">
                                    <img src={date1} alt="date1"></img>
                                    <span>Mar 07 2026</span>
                                </div>
                            </div>
                            <h3>How Students and Developers Use AI Tools to Build Apps Faster</h3>
                        </div>
                        <div className="BlogCard-ProfileDetails">
                            <div className="ProfileDetails-left">
                                <div className="ProfilePhoto">
                                    <img src={pro2} alt="pro2"></img>
                                </div>
                                <div className="ProfileName">
                                    <p>Desai Akash  | Findmyaitool</p>
                                </div>
                            </div>
                            <div className="ProfileDetail-right">
                                <p>View More</p>
                                {/* <img src={crossarrow} alt="crossarrow"></img> */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}