
import React from 'react'
import Hero from "../components/Hero";
import PopINkids from "../components/Popular-sec/PopINkids";
import PopINmen from "../components/Popular-sec/PopINmen";
import PopINwomen from "../components/Popular-sec/PopINwomen";
import Popular from "../components/Popular-sec/Popular";

function Home(){
    return (
    <>
    <div style={{ paddingTop: '50px' }}>
  <Hero />
</div>
    
    <Popular></Popular>
    
    </>
    );
}
export default Home;