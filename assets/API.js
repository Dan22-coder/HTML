let url = "https://dog.ceo/api/breeds/image/random";
let btn = document.querySelector("button");

btn.addEventListener("click", async () => {
    let link = await dogImg();
    let img = document.querySelector("img");
    img.setAttribute("src", link);
});

async function dogImg(){
    try{
        let res = await axios.get(url);
        console.log(res.data.message);
        return res.data.message;
    }catch (e){
        console.log("error -", e);
        return "No images";
    }
}