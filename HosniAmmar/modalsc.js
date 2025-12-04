// Get the modal
var modal = document.getElementById("myModal");
var modalContent = document.getElementById("modal-content");
var ModalSources = [
  `<!-- Slideshow container -->
  <div class="slideshow-container">
  <div class="myIframe">
          <iframe class="youtubeFrame" src="https://www.youtube.com/embed/lb8d-NzS9ls">
		  </iframe>
		  </div>

      
  </div>`,
  
  `<!-- Slideshow container -->
  <div class="slideshow-container">
  <div class="myIframe">
          <iframe class="youtubeFrame" src="https://youtube.com/embed/jN1c1P7Wf-w">
		  </iframe>
		  </div>

      
  </div>`,
  
  `<!-- Slideshow container -->
  <div class="slideshow-container">
  <div class="myIframe">
          <iframe class="youtubeFrame" src="https://youtube.com/embed/ExmIIEgqKwc">
		  </iframe>
		  </div>

      
  </div>`,
  
  `<!-- Slideshow container -->
  <div class="slideshow-container">
  <div class="myIframe">
  
          <iframe class="youtubeFrame" src="https://youtube.com/embed/mmK7avKcL7o">
		  </iframe>
		  </div>

      
  </div>`,
  
  `<!-- Slideshow container -->
  <div class="slideshow-container">
  <div class="myIframe">
          <iframe class="youtubeFrame" src="https://youtube.com/embed/mFHif1kNOa0">
		  </iframe>
		  </div>

      
  </div>`,
  
  `<!-- Slideshow container -->
  <div class="slideshow-container">
  <div class="myIframe">
          <iframe class="youtubeFrame" src="https://youtube.com/embed/MRQNFc-VVEA">
		  </iframe>
		  </div>

      
  </div>`,
  
  `<!-- Slideshow container -->
  <div class="slideshow-container">
  <div class="myIframe">
          <iframe class="youtubeFrame" src="https://youtube.com/embed/tyJm_VeNhhc">
		  </iframe>
		  </div>

      
  </div>`,
  
  `<!-- Slideshow container -->
  <div class="slideshow-container">
  <div class="myIframe">
          <iframe class="youtubeFrame" src="https://youtube.com/embed/D7ddRQPp2WY">
		  </iframe>
		  </div>

      
  </div>`,
  `<!-- Slideshow container -->
  <div class="slideshow-container">
  <div class="myIframe">
          <iframe class="youtubeFrame" src="null">
		  </iframe>
		  </div>

      
  </div>`,
    //Railit.io
  `<!-- Slideshow container -->
  <div class="slideshow-container">
  <div class="myIframe">
          <iframe class="youtubeFrame" src="https://youtube.com/embed/ugNiB2gWt-I">
		  </iframe>
		  </div>

      
  </div>`,
  `<!-- Slideshow container -->
  <div class="slideshow-container">
  <div class="myIframe">
          <iframe class="youtubeFrame" src="null">
		  </iframe>
		  </div>

      
  </div>`,
  `<!-- Slideshow container -->
  <div class="slideshow-container">
  <div class="myIframe">
          <iframe class="youtubeFrame" src="null">
		  </iframe>
		  </div>

      
  </div>`,
  `<!-- Slideshow container -->
  <div class="slideshow-container">
  <div class="myIframe">
          <iframe class="youtubeFrame" src="null">
		  </iframe>
		  </div>

      
  </div>`,
  `<!-- Slideshow container -->
  <div class="slideshow-container">
  <div class="myIframe">

          <iframe class="youtubeFrame" src="https://youtube.com/embed/ZaeCg79eFJ0">
		  </iframe>
		  </div>

      
  </div>`,
  `<!-- Slideshow container -->
  <div class="slideshow-container">
  <div class="myIframe">
          <iframe class="youtubeFrame" src="null">
		  </iframe>
		  </div>

      
  </div>`,
  `<!-- Slideshow container -->
  <div class="slideshow-container">
  <div class="myIframe">
          <iframe class="youtubeFrame" src="null">
		  </iframe>
		  </div>

      
  </div>`,
  `<!-- Slideshow container -->
  <div class="slideshow-container">
  <div class="myIframe">
          <iframe class="youtubeFrame" src="null">
		  </iframe>
		  </div>

      
  </div>`,
  `<!-- Slideshow container -->
  <div class="slideshow-container">
  <div class="myIframe">
          <iframe class="youtubeFrame" src="null">
		  </iframe>
		  </div>

      
  </div>`,
  `<!-- Slideshow container -->
  <div class="slideshow-container">
  <div class="myIframe">
          <iframe class="youtubeFrame" src="null">
		  </iframe>
		  </div>

      
  </div>`,
  `<!-- Slideshow container -->
  <div class="slideshow-container">
  <div class="myIframe">
          <iframe class="youtubeFrame" src="null">
		  </iframe>
		  </div>

      
  </div>`,
  //here
  
  //smasher.io
  `<!-- Slideshow container -->
  <div class="slideshow-container">
  <div class="myIframe">
          <iframe class="youtubeFrame" src="https://youtube.com/embed/bSj6_ZnyOHk">
		  </iframe>
		  </div>

      
  </div>`
  ,
  
];

// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
  if (event.target == modal) {
    slideIndex = 1;
    const iFrames = document.getElementsByClassName("youtubeFrame");
    for(const frame of iFrames){
      frame.contentWindow.postMessage('{"event":"command","func":"stopVideo","args":""}', '*')
    }
    modal.style.display = "none";

  }
} 

const posts = document.getElementsByClassName("project-item");
console.log(posts.length);
for(const post of posts){
    post.addEventListener('click', function() {
        //Get original image URL
        modalContent.innerHTML=ModalSources[post.tabIndex];
        modal.style.display = "block";

    },false);
}

var slideIndex = 1;
//showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  const iFrames = document.getElementsByClassName("youtubeFrame");
  for(const frame of iFrames){
    frame.contentWindow.postMessage('{"event":"command","func":"stopVideo","args":""}', '*')
  }
  var i;
  var slides = document.getElementsByClassName("mySlides");
  var dots = document.getElementsByClassName("dot");
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
      dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";
  dots[slideIndex-1].className += " active";
} 