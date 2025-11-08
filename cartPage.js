document.addEventListener("DOMContentLoaded",()=>{
     displayCart()
})

function displayCart(){
    let cart=JSON.parse(localStorage.getItem("cart")) || [];
    let totalprice=document.getElementById("totalprice");
    let cartcontent=document.getElementById("cartcontent");

    cartcontent.innerHTML="";
    let totalBill =0;
    
    if(cart.length==0){
        cartcontent.innerHTML=`<p>Your Cart is Empty. Start Shopping</p>`
        totalprice.innerHTML=0;
    }
    cart.map((product,i)=>{
        totalBill += (product.price) * 80;

        let productElement = document.createElement("div");
        productElement.setAttribute("class","product-info");
        productElement.innerHTML=`
        
        <main>
        <img src="${product.thumbnail}"/>
        
        <div id="cart">
         <h1>${product.title}</h1>
        <div id="availability"><strong>Availability:</strong>${product.availabilityStatus}</div>
        <div id="category"><strong>Category:</strong>${product.category}</div>
        <div id="return"><strong>Return Policy:</strong>${product.returnPolicy}</div>
        <div id="shipping"><strong>Shipping Information:</strong>${product.shippingInformation} </div>
        <div id="stock"><strong>Stock:</strong>${product.stock}</div>
        <div id="warranty"><strong>Warranty Information:</strong>${product.warrantyInformation}</div>
        <div id="price"><strong>Price:<i class="fa-solid fa-indian-rupee-sign"></i></strong>${product.price*80}</div>
        </div>
        <div id="btn"><button id="remove" onclick="RemoveFromCart(${i})">Remove</button></div>
        </main>
        `;
        cartcontent.appendChild(productElement);
    })
    totalprice.innerHTML=`<h2>Total Price: <i class="fa-solid fa-indian-rupee-sign"></i>
    ${totalBill.toFixed(
        2
    )}</h2>
    `
}
function RemoveFromCart(index){
    // console.log(index."removefromcart");
    let cart=JSON.parse(localStorage.getItem("cart")) || []
    console.log(cart);
    cart.splice(index,1)
    localStorage.setItem("cart",JSON.stringify(cart))
    displayCart()
}