let imgs = Array.from(document.querySelectorAll(".gallery img"));
let imgGallery = document.getElementById("imgGallery");


imgs.forEach(img => {
    console.log(img);

    img.addEventListener("click", function (event) {
        let imgsSrc = event.target.src;
        let imgAlt = event.target.alt;


        imgGallery.innerHTML =
            ` <img src="${imgsSrc}" alt="${imgAlt}" class="w-full ">`
            ;
    });
});
