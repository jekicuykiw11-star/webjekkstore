let cart = JSON.parse(localStorage.getItem('cart')) || [];
let total = cart.reduce((sum,i)=>sum+i.price,0);
renderCart();

function addToCart(name, price){
  cart.push({name, price});
  localStorage.setItem('cart', JSON.stringify(cart));
  total += price;
  renderCart();
}

function renderCart(){
  const box = document.getElementById('cart-items');
  if(!box) return;
  box.innerHTML = '';
  cart.forEach(item=>{
    const div = document.createElement('div');
    div.className='cart-item';
    div.innerText = item.name + ' - Rp ' + item.price;
    box.appendChild(div);
  });
  document.getElementById('total').innerText = 'Total: Rp ' + total;
}
 function resetCart() {
  localStorage.removeItem("cart");
  document.getElementById("cart-items").innerHTML = "";
  document.getElementById("total").innerText = "Total: Rp 0";
  alert("Keranjang berhasil direset!");
}