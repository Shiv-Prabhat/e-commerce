import hero_image_1 from '../assets/hero_image-1.webp';
import hero_image_2 from '../assets/hero_image-2.webp';
import hero_image_3 from '../assets/hero_image-3.webp';
 

function Hero(){
    return<div id="carouselExample" class="carousel slide container "style={{width:"100%"}}>
  <div class="carousel-inner "style={{width:"100%"}}>
    <div class="carousel-item active hero-section-1" style={{width:"100%"}}>
      <img src={hero_image_1} class="d-block w-100" alt="..." style={{width:"100%"}}/>
    </div>
    <div class="carousel-item hero-section-2" style={{width:"100%"}}>
      <img src={hero_image_2} class="d-block w-100" alt="..."/>
    </div>
    <div class="carousel-item hero-section-3" style={{width:"100%"}}>
      <img src={hero_image_3} class="d-block w-100" alt="..."/>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>
}
export default Hero;