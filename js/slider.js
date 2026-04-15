

const images = [
     {
        imgId:1,
       imgurl: "https://blog.sothebysrealty.co.uk/hs-fs/hubfs/Imported_Blog_Media/Most%20Popular%20Dog%20Breeds%20UK-jpg-1.jpg?width=1600&height=914&name=Most%20Popular%20Dog%20Breeds%20UK-jpg-1.jpg"
    },
     {imgId:2,
        imgurl: "https://dogsinc.org/wp-content/uploads/2023/10/c529a263-8ffa-4521-a47e-babb146f1e6b.png"
     },
     {
        imgId:3,
        imgurl:"https://www.guidedogs.org.uk/api/media/v3/assets/blt437ba089a41efe14/bltebdb7658d31cf031/68f77e00d1d5e9187e9b81d1/Golden_puppy_sitting.jpg?format=webp&width=3840&quality=75"
     },
     {
        imgId:4,
        imgurl:"https://www.pdinsurance.co.nz/wp-content/uploads/2021/03/Labrador-Personality-and-Profile-1-1024x768.jpg"
     },
       
]

let currentImgIndex = 0;
let prev = null
const imgTag = document.querySelector(".sliderImg");
imgTag.id = images[currentImgIndex].imgId
imgTag.src = images[currentImgIndex].imgurl;
const prevBtn = document.querySelector('.Prev');
const nextBtn = document.querySelector('.Next');

const imgDiv = document.querySelector(".imgBlock");
const dotBlock = document.createElement("div");
dotBlock.className = "dotBlock"
images.forEach((items)=>{
    const dot = document.createElement("div");
    dot.className="dot";
    dot.id = items.imgId;
    dotBlock.append(dot)
imgDiv.append(dotBlock)
})

dotBlock.addEventListener("click",(evt)=>{

    if (evt.target.classList.contains("dot")) {
    clearInterval(mySlideInterval);
    const clicked = Number(evt.target.id);
    currentImgIndex = images.findIndex((item)=>item.imgId === clicked);
    updateImage();
    mySlideInterval = startSlider()
    }
    if (prev) {
        prev.classList.remove("dotActive");
    }
    evt.target.classList.add("dotActive")
    prev = evt.target
})

function updateImage() {
        imgTag.classList.add("fade-out");
        setTimeout(() => {
        imgTag.src = images[currentImgIndex].imgurl;
        imgTag.id = images[currentImgIndex].imgId;

        imgTag.classList.remove("fade-out");

    }, 250);
       const dots = document.querySelectorAll(".dot");
   dots.forEach((element)=>{
    element.classList.remove("dotActive")
   })
   const currentId = images[currentImgIndex].imgId;
document.getElementById(currentId).classList.add("dotActive");
}

prevBtn.addEventListener("click",()=>{
    clearInterval(mySlideInterval)
    if (currentImgIndex === 0) {
        currentImgIndex = images.length - 1
       updateImage()
    }else{
        currentImgIndex--
        updateImage()
    }
     mySlideInterval = startSlider()
})
nextBtn.addEventListener("click",()=>{
    clearInterval(mySlideInterval)
    if (currentImgIndex === images.length - 1) {
       currentImgIndex = 0;
        updateImage()
    }else{
       currentImgIndex++;
    updateImage()
    }
    mySlideInterval = startSlider()
})

let mySlideInterval =  setInterval(()=>{
currentImgIndex++;

if (currentImgIndex >= images.length) {
    currentImgIndex = 0;
}
updateImage()
},2000)


function startSlider() {
    return setInterval(() => {
        currentImgIndex++;

        if (currentImgIndex >= images.length) {
            currentImgIndex = 0;
        }

        updateImage();
    }, 2000);
}


console.log(images[currentImgIndex]);
