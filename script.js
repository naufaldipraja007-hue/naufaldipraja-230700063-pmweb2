const container=
document.getElementById(
"productContainer"
);

const loading=
document.getElementById(
"loading"
);

const error=
document.getElementById(
"error"
);

const search=
document.getElementById(
"search"
);

let products=[];

async function getProducts(){

try{

loading.style.display=
"block";

const response=
await fetch(
"https://fakestoreapi.com/products"
);

if(!response.ok){

throw new Error(
"API gagal"
);

}

products=
await response.json();

showProducts(products);

loading.style.display=
"none";

}catch(err){

loading.style.display=
"none";

error.innerHTML=
"Gagal mengambil data API";

console.log(err);

}

}

function showProducts(data){

container.innerHTML="";

data.forEach(product=>{

container.innerHTML+=`

<div class="card">

<img src="${product.image}">

<h3>
${product.title}
</h3>

<div class="price">
$${product.price}
</div>

<div class="category">
${product.category}
</div>

<p>

${product.description.substring(0,70)}...

</p>

<br>

<button>
Tambah Keranjang
</button>

</div>

`;

});

}

search.addEventListener(
"keyup",
function(){

let keyword=
search.value
.toLowerCase();

let hasil=
products.filter(item=>

item.title
.toLowerCase()
.includes(keyword)

);

showProducts(hasil);

}
);

getProducts();