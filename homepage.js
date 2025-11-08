let Allproducts=[];

function fetchData(){
    fetch("https://dummyjson.com/products").then((res)=>{
        return res.json();
    }).then ((val)=>{
        // console.log(val.products);
        Allproducts=val.products;
        // console.log(Allproducts);
        localStorage.setItem("allproducts",JSON.stringify(Allproducts))
        displayProduct(Allproducts)
    })
}
function displayProduct(product){
    console.log(product);
    let output ="";
    product.map((v)=>{
        let price = Math.ceil(v.price * 80);
        let rate = Math.round(v.rating);
        output +=`
         <main>
         <div id="cart">
        <div id="image"><img src="${v.images[0]}"/></div>
       <strong> <p class="title">${v.title}</p></strong>
       <div id="rating"><span id="rating-box"><strong>Rating:</strong>${"⭐".repeat(rate)}</span></div>
       <div id="price"><strong>Price:</strong><span id="cost"><i class="fa-solid fa-indian-rupee-sign"></i>${v.price*80}</span></div>
       <div><button id="view" onClick="ViewMore(${v.id})">ViewMore</button></div>
         </div>
         </main>
        `
    });
    document.getElementById("containerBox").innerHTML=output

    document.getElementById("input")
    .addEventListener("input", function searchItem(e){
        let searchTerm = e.target.value.toLowerCase();
        // console.log(searchItem);

        let filteredProduct = Allproducts.filter((val)=>{
            return (
                val.title.toLowerCase().includes(searchTerm) ||
                val.category.toLowerCase().includes(searchTerm)
            );

        })
        displayProduct(filteredProduct);
    })
}
fetchData();

function ViewMore(productId){
    console.log(productId);
    localStorage.setItem("productId",productId)
    window.location.href="./viewDetails.html"
}