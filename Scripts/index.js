let bagItems;
onLoad();
 function onLoad(){
let bagItems_str=localStorage.getItem('bagItems');
bagItems = bagItems_str ? JSON.parse(bagItems_str) : [];
 itemDisplay();
 bagcount();
 }

function addToBag(itemId){
  
 bagItems.push(itemId);
  localStorage.setItem('bagItems',JSON.stringify(bagItems));
 bagcount();
}

function bagcount(){
  let count = document.querySelector(".bag-count"); 
  count.innerText=bagItems.length;
}

function itemDisplay(){ 
let itemsContainerElement = document.querySelector('.items_container');
if(!itemsContainerElement){
  return;
}
let saleitems=``;

items.forEach(item => {
   saleitems+=`
    <div class="item_container">
      <div class="image-rating-container">
         <img class="image" src=${item.image} alt="">
          <button class="material-symbols-outlined wishlist" onclick="wishlistitem(${item.id})" >favorite</button>
      <div class="rating">${item.rate.rating}⭐|${item.rate.count}</div>
      </div>
     
      <div class="item-name">
        <h3 class="item-heading">${item.name} </h3>
         <h4 class="item-info">${item.info}</h4> 
       </div>
      <div class="priceoffers">
        <span class="discount_price">₹${item.discount_price}</span>
        <span class="original_price">₹${item.original_price}</span>
        <span class="discount">(${item.discount})</span>
       </div>
     <button class="btn" onclick="addToBag(${item.id})">Add to Bag</button>
    </div>`
});
 itemsContainerElement.innerHTML=saleitems;
}
 
function wishlistitem(){
let fav_Items=document.querySelector('.item_container');
let fav_Item=``;
items.forEach(item=>{
  fav_Items=`
  <div class="image-rating-container">
         <img class="image" src=${item.image} alt="">
          <button class="wishlist" onclick="wishlistitem(${item.id})" >❤️</button>
      <div class="rating">${item.rate.rating}⭐|${item.rate.count}</div>
      </div>
     
      <div class="item-name">
        <h3 class="item-heading">${item.name} </h3>
         <h4 class="item-info">${item.info}</h4> 
       </div>
      <div class="priceoffers">
        <span class="discount_price">₹${item.discount_price}</span>
        <span class="original_price">₹${item.original_price}</span>
        <span class="discount">(${item.discount})</span>
       </div>
     <button class="btn" onclick="addToBag(${item.id})">Add to Bag</button>`
})
  fav_Items.innerHTML=fav_Item; 
}
