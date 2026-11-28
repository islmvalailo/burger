// WhatsApp заведения. Формат: код страны и номер, без плюса и пробелов.
const WHATSAPP_NUMBER = "7752053850";

const menu = [
  {id:1,name:"Маргарита Пицца",cat:"pizza",group:"Пицца",price:1700,desc:"Тонкое тесто, сыр и сочные томаты.",ingredients:"Тесто, томатный соус, моцарелла, помидоры, итальянские травы.",serving:"Горячая пицца, нарезанная на кусочки.",img:"https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=700&q=85"},
  {id:2,name:"Сырная Пицца",cat:"pizza",group:"Пицца",price:1900,desc:"Нежная пицца с сырным миксом.",ingredients:"Тесто, сливочный соус, моцарелла, чеддер и сырный микс.",serving:"Горячая пицца, нарезанная на кусочки.",img:"https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=700&q=85"},
  {id:3,name:"Пепперони Пицца",cat:"pizza",group:"Пицца",price:2000,desc:"Классика с пикантной пепперони.",ingredients:"Тесто, томатный соус, моцарелла, пепперони.",serving:"Горячая пицца, нарезанная на кусочки.",img:"https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=700&q=85"},
  {id:4,name:"Грибная Пицца",cat:"pizza",group:"Пицца",price:2100,desc:"Ароматные грибы и много сыра.",ingredients:"Тесто, сливочный соус, моцарелла, шампиньоны, специи.",serving:"Горячая пицца, нарезанная на кусочки.",img:"https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=85"},
  {id:5,name:"Классический бургер",cat:"burger",group:"Бургеры",price:1800,desc:"Сочный бургер с нежной котлетой.",ingredients:"Булочка с кунжутом, говяжья котлета, сыр, салат, томат, огурец, фирменный соус.",serving:"Собранный бургер в упаковке.",img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=85"},
  {id:6,name:"Чизбургер",cat:"burger",group:"Бургеры",price:2000,desc:"Сочная котлета и расплавленный сыр.",ingredients:"Булочка, говяжья котлета, двойной сыр, огурцы, лук, фирменный соус.",serving:"Собранный бургер в упаковке.",img:"https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=700&q=85"},
  {id:7,name:"Чикен бургер",cat:"burger",group:"Бургеры",price:1750,desc:"Хрустящая курица в мягкой булочке.",ingredients:"Булочка, куриное филе в панировке, салат, томат, сырный соус.",serving:"Собранный бургер в упаковке.",img:"https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=700&q=85"},
  {id:8,name:"Лаваш с курицей",cat:"lavash",group:"Лаваш",price:1600,desc:"Сытный лаваш с курицей и овощами.",ingredients:"Лаваш, курица, капуста, огурец, томат, картофель фри, фирменный соус.",serving:"Завёрнутый и поджаренный лаваш.",img:"https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=700&q=85"},
  {id:9,name:"Лаваш с говядиной",cat:"lavash",group:"Лаваш",price:1900,desc:"Сочный лаваш с говядиной.",ingredients:"Лаваш, говядина, свежие овощи, картофель фри, фирменный соус.",serving:"Завёрнутый и поджаренный лаваш.",img:"https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=700&q=85"},
  {id:10,name:"Куриные наггетсы",cat:"nuggets",group:"Наггетсы",price:1300,desc:"Золотистые кусочки курицы.",ingredients:"Куриное филе, хрустящая панировка, специи.",serving:"Порция в коробочке, соус по выбору.",img:"https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=700&q=85"},
  {id:11,name:"Крылышки BBQ",cat:"chicken",group:"Чикен",price:2200,desc:"Куриные крылышки с соусом BBQ.",ingredients:"Куриные крылышки, специи, соус барбекю.",serving:"Горячая порция в коробочке.",img:"https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=700&q=85"},
  {id:12,name:"Стрипсы",cat:"chicken",group:"Чикен",price:1900,desc:"Куриное филе в хрустящей корочке.",ingredients:"Куриное филе, панировка, специи.",serving:"Порция стрипсов с соусом.",img:"https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=700&q=85"},
  {id:13,name:"Картофель фри",cat:"snacks",group:"Закуски",price:700,desc:"Золотистый картофель с солью.",ingredients:"Картофель, соль, растительное масло.",serving:"Горячая порция в коробочке.",img:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=85"},
  {id:14,name:"Луковые кольца",cat:"snacks",group:"Закуски",price:900,desc:"Хрустящие кольца в панировке.",ingredients:"Лук, панировка, специи.",serving:"Порция с соусом.",img:"https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=700&q=85"},
  {id:15,name:"Хот-дог",cat:"snacks",group:"Закуски",price:1100,desc:"Классический хот-дог с соусами.",ingredients:"Булочка, сосиска, кетчуп, горчица, лук.",serving:"В индивидуальной упаковке.",img:"https://images.unsplash.com/photo-1612392062631-94dd858cba88?auto=format&fit=crop&w=700&q=85"},
  {id:16,name:"Кола",cat:"drinks",group:"Напитки",price:500,desc:"Освежающий газированный напиток.",ingredients:"Газированный напиток. Объём уточняйте при заказе.",serving:"Охлаждённая бутылка или стакан.",img:"https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=700&q=85"},
  {id:17,name:"Молочный коктейль",cat:"drinks",group:"Напитки",price:1200,desc:"Нежный молочный коктейль.",ingredients:"Молоко, мороженое, сироп на выбор.",serving:"В высоком стакане.",img:"https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=700&q=85"},
  {id:18,name:"Чизкейк",cat:"dessert",group:"Десерты",price:1300,desc:"Нежный десерт к напитку.",ingredients:"Сливочный сыр, песочная основа, сахар, ваниль.",serving:"Порционный кусочек.",img:"https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=700&q=85"},
  {id:19,name:"Пончик",cat:"dessert",group:"Десерты",price:800,desc:"Мягкий пончик с глазурью.",ingredients:"Сдобное тесто, глазурь, сахарная посыпка.",serving:"В небольшой коробочке.",img:"https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=700&q=85"}
];

const $ = id => document.getElementById(id);
const cart = [];
let activeFilter = "all";
let selectedFood = null;
const money = value => value.toLocaleString("ru-RU") + " ₸";
const countFor = id => cart.filter(item => item.food.id === id).reduce((sum,item) => sum + item.qty,0);

function renderMenu(){
  const query = $("search").value.trim().toLowerCase();
  const visible = menu.filter(food =>
    (activeFilter === "all" || food.cat === activeFilter) &&
    (food.name.toLowerCase().includes(query) || food.desc.toLowerCase().includes(query))
  );
  $("products").innerHTML = visible.map(food => {
    const count = countFor(food.id);
    return `<article class="card" data-food="${food.id}" tabindex="0">
      <div class="photo"><img src="${food.img}" alt="${food.name}" loading="lazy" onerror="this.onerror=null;this.src='https://placehold.co/600x400/292738/ffc928?text=MMM+Burger'"></div>
      <h3>${food.name}</h3><p>${food.desc}</p>
      <div class="card-bottom"><strong class="price">${money(food.price)}</strong>${count ? `<span class="quantity">${count}</span>` : ""}<button class="plus" data-add="${food.id}" aria-label="Добавить">+</button></div>
    </article>`;
  }).join("");
  $("empty").classList.toggle("hidden", visible.length > 0);
}

function openLayer(element){
  $("shade").classList.remove("hidden");
  element.classList.remove("hidden");
}
function closeLayers(){
  $("shade").classList.add("hidden");
  $("foodModal").classList.add("hidden");
  $("cartPanel").classList.add("hidden");
}
function openFood(id){
  selectedFood = menu.find(food => food.id === id);
  if(!selectedFood) return;
  $("detailImage").src = selectedFood.img;
  $("detailImage").alt = selectedFood.name;
  $("detailCategory").textContent = selectedFood.group;
  $("detailName").textContent = selectedFood.name;
  $("detailDesc").textContent = selectedFood.desc;
  $("detailIngredients").textContent = selectedFood.ingredients;
  $("detailServing").textContent = selectedFood.serving;
  $("detailPrice").textContent = money(selectedFood.price);
  $("gift").checked = false;
  $("giftMessage").value = "";
  $("giftMessage").classList.add("hidden");
  openLayer($("foodModal"));
}
function addToCart(food, gift=false, giftText=""){
  const key = food.id + "|" + gift + "|" + giftText;
  const existing = cart.find(item => item.key === key);
  if(existing) existing.qty++;
  else cart.push({key,food,gift,giftText,qty:1});
  renderCart();
  renderMenu();
}
function renderCart(){
  const totalCount = cart.reduce((sum,item) => sum + item.qty,0);
  const total = cart.reduce((sum,item) => sum + item.food.price * item.qty,0);
  $("headerCount").textContent = totalCount;
  $("barCount").textContent = totalCount;
  $("barTotal").textContent = money(total);
  $("total").textContent = money(total);
  $("sendOrder").disabled = cart.length === 0;
  $("cartHint").classList.toggle("hidden", cart.length > 0);
  $("cartList").innerHTML = cart.length ? cart.map(item => `
    <div class="cart-row">
      <img src="${item.food.img}" alt="">
      <div><h4>${item.food.name}</h4><small>${item.gift ? "🎁 Подарочная упаковка" : "Обычная упаковка"}${item.giftText ? " · " + item.giftText : ""}</small>
        <div class="qty-controls"><button data-change="-1" data-key="${encodeURIComponent(item.key)}">−</button><b>${item.qty}</b><button data-change="1" data-key="${encodeURIComponent(item.key)}">+</button></div>
      </div><strong class="row-price">${money(item.food.price * item.qty)}</strong>
    </div>`).join("") : `<p class="empty">Корзина пока пустая. Выберите что-нибудь вкусное!</p>`;
}
function openCart(){
  $("foodModal").classList.add("hidden");
  renderCart();
  openLayer($("cartPanel"));
}
function sendWhatsApp(message){
  const url = message
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    : `https://wa.me/${WHATSAPP_NUMBER}`;
  window.open(url,"_blank");
}

$("filters").addEventListener("click",event => {
  const button = event.target.closest("[data-filter]");
  if(!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active",item === button));
  renderMenu();
});
$("search").addEventListener("input",renderMenu);
$("products").addEventListener("click",event => {
  const add = event.target.closest("[data-add]");
  if(add){
    event.stopPropagation();
    const food = menu.find(item => item.id === Number(add.dataset.add));
    if(food) addToCart(food);
    return;
  }
  const card = event.target.closest("[data-food]");
  if(card) openFood(Number(card.dataset.food));
});
$("products").addEventListener("keydown",event => {
  if((event.key === "Enter" || event.key === " ") && event.target.matches(".card")) openFood(Number(event.target.dataset.food));
});
$("gift").addEventListener("change",() => $("giftMessage").classList.toggle("hidden",!$("gift").checked));
$("addDetail").addEventListener("click",() => {
  if(!selectedFood) return;
  addToCart(selectedFood,$("gift").checked,$("giftMessage").value.trim());
  closeLayers();
});
$("openCart").addEventListener("click",openCart);
$("bottomCart").addEventListener("click",openCart);
document.querySelectorAll(".close-all").forEach(button => button.addEventListener("click",closeLayers));
$("shade").addEventListener("click",closeLayers);
$("cartList").addEventListener("click",event => {
  const button = event.target.closest("[data-change]");
  if(!button) return;
  const key = decodeURIComponent(button.dataset.key);
  const item = cart.find(row => row.key === key);
  if(!item) return;
  item.qty += Number(button.dataset.change);
  if(item.qty <= 0) cart.splice(cart.indexOf(item),1);
  renderCart();
  renderMenu();
});
$("sendOrder").addEventListener("click",() => {
  if(!cart.length) return;
  const lines = cart.map(item =>
    `• ${item.food.name} × ${item.qty} — ${money(item.food.price * item.qty)}${item.gift ? " (подарочная упаковка)" : ""}${item.giftText ? "\n  Открытка: " + item.giftText : ""}`
  );
  const total = cart.reduce((sum,item) => sum + item.food.price * item.qty,0);
  let message = `Здравствуйте! Хочу оформить заказ в MMM Burger:\n\n${lines.join("\n")}\n\nИтого: ${money(total)}`;
  const name = $("buyerName").value.trim();
  const address = $("buyerAddress").value.trim();
  const note = $("buyerNote").value.trim();
  if(name) message += `\nИмя: ${name}`;
  if(address) message += `\nАдрес доставки: ${address}`;
  if(note) message += `\nПожелание: ${note}`;
  sendWhatsApp(message);
});
$("quickWhatsApp").addEventListener("click",() => sendWhatsApp(""));
renderMenu();
renderCart();
