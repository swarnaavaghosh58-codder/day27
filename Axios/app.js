let btn = document.querySelector("button");

btn.addEventListener("check", async () =>{
    let fact = await getsFacts();
    console.log(fact);
    let p = docoment. queryselector("#result");
    p.innerText = fact;
});

let url = "https://api.api-ninjas.com/v1/cats?name=abyssinian"; // example


async function getFacts(){
    try{
        let res = await axios .get(url);
        return res.data.fact;

    }catch (e) {
        console.log("error-r",e);
        return "No fact found ";
    }

}