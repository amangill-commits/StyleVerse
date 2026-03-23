let bagItemsObject;
onLoad();

function onLoad(){
bagcount();
display_bagItems();
bagSummary();
}

function removeItem(bagitemId){
bagItems=bagItems.filter(itemId => itemId!= bagitemId);
localStorage.setItem('bagItems',JSON.stringify(bagItems));
display_bagItems();
bagcount();
bagSummary();
}

function display_bagItems(){
  let bagItemsContainer=document.querySelector('.bagItems');
  let shopping_items=``;
  
bagItemsObject=bagItems.map(itemId => {
  for(let i=0;i<items.length;i++){
    if(itemId==items[i].id){
    return items[i]
    }
  }

});

  bagItemsObject.forEach(bagItem => {

  shopping_items+=`
   
    <div class="bag_item">
      <img class="bagitem_image" src=${bagItem.image} alt="">
     <div class="bag_itemDetails">
      <h4 class="bag_ItemBrand">${bagItem.itemBrand}</h4>
      <a class="bag_itemInfo" href="#">${bagItem.info}</a>
      <p class="bag_itemSeller">${bagItem.seller}</p>
      <div class="bagItem-size-quantiity">
      <div class="size-quantity">
      Size:
      <select>   
       <option value="S" >S</option>
       <option value="M">M</option>
       <option value="L">L</option>
       <option value="XL">XL</option>
       <option value="XXL">XXL</option>
       <option value="3XL">3XL</option>
       <option value="4XL">4XL</option>
       <option value="5XL">5XL</option>
        </select>
       
      </div>

      <div class="size-quantity">
        Qty:
         <select>
       <option value="1">1</option>
       <option value="2">2</option>
       <option value="3">3</option>
       <option value="4">4</option>
       <option value="5">5</option>
       <option value="6">6</option>
       <option value="7">7</option>
       <option value="8">8</option>
        </select>
        </div>
      </div>
      <div class="bagItems_price">
        <span class="current-price">₹${bagItem.discount_price}</span><span class="original-price">₹${bagItem.original_price}</span><span class="discount">${bagItem.discount}</span>
      </div>

      <div class="return-info">
        <span class="material-symbols-outlined return-icon">replay</span>
        <b>${bagItem.return}</b><p>return available</p>

      </div>

     </div>
     <div class="remove-btn">
     <button onclick="removeItem(${bagItem.id})" class="remove-btn material-symbols-outlined"> close </button>
     </div>

      </div>`
  });
  bagItemsContainer.innerHTML=shopping_items;
}


function bagSummary(){
  let totalMRP=0;
  let discount=0;
  let platformFees=55;
  
  
  bagItemsObject.forEach(item=>{
  totalMRP+=item.original_price;
  discount+=item.original_price-item.discount_price;
  })
  let totalPrice=totalMRP-discount+platformFees;
  
  let bagprice=document.querySelector('.bag_price');
  bagprice.innerHTML=`
       <h4 class="price_heading">PRICE DETAILS(${bagItems.length} Items)</h4>
     <div class="price_details"> <p> Total MRP</p><p>₹ ${totalMRP}</p></div>
     <div class="price_details"> <p>Discount on MRP</p><p>-₹ ${discount}</p> </div>
     <div class="price_details"> <p>Coupon Discount</p><p>Apply Coupon</p></div>
     <div class="price_details"> <p>Platform Fees</p><p>₹ ${platformFees}</p></div>
     <div class="price_details total-price"><p>Total Amount</p><p>₹ ${totalPrice}</p></div>
     <button class="placeOrder-btn">Place Order</button>`
}
