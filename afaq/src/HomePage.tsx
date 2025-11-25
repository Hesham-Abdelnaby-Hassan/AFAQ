import React from 'react';
import HeroSection from './sections/HeroSection/HeroSection';
import Header from './sections/Header';
import Description from './sections/Description/Description';
import MissionVision from './sections/MissionVision/MissionVision';


// Example icons (replace with SVGs from your design system)
const IconConnect = () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="8" height="8" rx="2" fill="#0487D9" />
        <rect x="13" y="3" width="8" height="8" rx="2" fill="#C4F305" />
        <rect x="3" y="13" width="8" height="8" rx="2" fill="#A61A0C" />
        <rect x="13" y="13" width="8" height="8" rx="2" fill="#1F2853" />
    </svg>
)


const IconLeaf = ({ color = '#0487D9' }) => (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M32 4c8 0 16 6 20 12-4 6-12 12-20 12S20 22 16 16C20 10 24 4 32 4z" fill={color} opacity="0.9" />
    </svg>
)

export default function AfaqOnePage() {
    return (
        <>
            <Header />
            <HeroSection />
            <Description />
            <MissionVision />
        </>
    );
}