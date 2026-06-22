import React from "react";
import HeroSection from "./heroSection";
import CardSection from "./cardSection";
import AgentCategories from "./agentCategories";
import Blogs from "./blogs";
import FeaturedAiAgent from "./featuredAiAgent";
import AiCategories from "./aiCategories";
import AskQuestion from "./askQuestion";
import ExploreGPT from "./exploreGPT";

export default function HomePage() {
    return(
        <div>
            <HeroSection/>
            <CardSection/>
            <FeaturedAiAgent/>
            <AgentCategories/>
            <AiCategories/>
            <ExploreGPT/>
            <Blogs/>
            <AskQuestion/>
        </div>
    )
}