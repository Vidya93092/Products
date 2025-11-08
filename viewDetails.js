document.addEventListener("DOMContentLoaded", ()=>{
    let Allproducts=JSON.parse(localStorage.getItem("allproducts"));
    let productId = localStorage.getItem("productId");
    let productDetails= document.getElementById("viewDetails");
    console.log(productId);
    // console.log(Allproducts);

    
    if(productId && Allproducts){
        
        let selectedProduct = Allproducts.find((v)=>{
            return v.id == productId
        });
        console.log(selectedProduct);
        if(selectedProduct){
            productDetails.innerHTML=`
            <main>
            <div id="cart">
            <img src="${selectedProduct.thumbnail}" id="image"/>
            <div id="detail">
            <h1 id="title">${selectedProduct.title}</h1>
            <div id="brand"><strong>Brand:</strong>${selectedProduct.brand}</div>
            <div id="category"><strong>Category:</strong>${selectedProduct.category}</div>
            <div id="description"><strong>Description:</strong>${selectedProduct.description}</div>
             <div id="price"><strong>Price:<i class="fa-solid fa-indian-rupee-sign"></i></strong><span id="cost">${selectedProduct.price*80}</span></div>
            <div><button id="add">Add to Cart</button> <button id="back">Back to Home</button></div>
            </div>
            <h1 id="h1">Customer reviews</h1>
            <hr>
            ${selectedProduct.reviews.map((review)=>
                `
                <div id="rating">${"❤️".repeat(review.rating)}${"🖤".repeat(5-review.rating)}</div>
                <P id="comment">${review.comment}</P>
                <p id="nam">By <strong>${review.reviewerName}</strong> on ${new Date(review.date)}</p>
                <hr>            
                  `
            )}
            `
            document.getElementById("back").addEventListener("click",()=>{
                window.location.href="./homepage.html"
            })
            document.getElementById("add").addEventListener("click",()=>{
                AddToCart(selectedProduct)
            })
        }
    }else{
        productDetails.innerHTML=`<p>No product Found</p>`
    }
})

function AddToCart(product){
    console.log(product);
    let cart=JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart",JSON.stringify(cart));
    alert("Product is added successfully......")
}