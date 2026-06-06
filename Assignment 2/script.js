
//Task 1 Create an image that changes when button is clicked.
function swapImage(){
    let images = document.getElementsByTagName('img');
    
    for(let i = 0; i < images.length; i++){
        // .includes() check lkrta hai if the filename exists anywhere inside the absolute URL
        if(images[i].src.includes("images/moon.jpg")){
            images[i].src = "images/moon 2.jpg";
            //else se wapis original image pe le aayega
        } else {
            images[i].src = "images/moon.jpg";
        }       
    }
}

//Task 2 Increase image size when mouse moves over image.
function increasesize(){
    var image = document.getElementById("image");
    image.style.width = "300px";   
}

//Task 3 Return image to normal size when mouse leaves image.
function decresesize(){
    var image = document.getElementById("image");
    image.style.width = "200px";
}


//Task 4: Create 3 thumbnail images and display clicked image in large preview.
function changeImage(thumbnail, largeImageUrl) {
const previewImg = document.getElementById('main-preview');
            
// 1. Apply a quick fade-out effect
// previewImg.style.opacity = 0;
            
setTimeout(() => {
    // 2. Change the source of the large image after fade-out
    previewImg.src = largeImageUrl;
    // 3. Fade back in
    previewImg.style.opacity = 1;
}, 200); // Matches transition timing

// 4. Update active border on thumbnails
document.querySelectorAll('.thumbnail').forEach(thumb => {
    thumb.classList.remove('active');
});
thumbnail.classList.add('active');}



//Task 5: Create 3 thumbnail images and display clicked image in large preview.
// 1. Store your image URLs in an array (list)
        const images = [
            "images/scenery.jpg",
            "images/scenery 2.jpg",
            "images/scenery 3.jpg"
        ];

        // 2. Keep track of which image is currently showing (0 means the first one)
        let currentIndex = 0;

        // Grab the image element from the HTML once to can reuse it
        const sliderImg = document.getElementById('slider-image');

        // 3. Logic for the "Next" button
        function nextImage() {
            currentIndex++; // Move to the next index
            
            // If we go past the last image, wrap around to the first one (0)
            if (currentIndex >= images.length) {
                currentIndex = 0;
            }
            
            // Update the image source
            sliderImg.src = images[currentIndex];
        }

        // 4. Logic for the "Previous" button
        function prevImage() {
            currentIndex--; // Move to the previous index
            
            // If we go below 0, wrap around to the very last image
            if (currentIndex < 0) {
                currentIndex = images.length - 1;
            }
            
            // Update the image source
            sliderImg.src = images[currentIndex];
        }