let products = [
{ id: 1, name: "Laptop", price: 1500 },
{ id: 2, name: "Phone", price: 800 },
{ id: 3, name: "Tablet", price: 600 }
];

function getProductById(id) {
return products.find(p => p.id === id) || null;
}

function getTotalPrice() {
return products.reduce((sum, p) => sum + p.price, 0);
}

products.push({ id: 4, name: "Headphone", price: 200 });


function getExpensiveProducts() {
return products.filter(p => p.price > 700).map(p => p.name);
}

function renderResult() {
const out = document.getElementById("output");
out.innerHTML = "";


const productRow = document.createElement("div");
productRow.className = "output-row";
productRow.innerHTML = `<span class="output-label">Sản phẩm id=2:</span> ${JSON.stringify(getProductById(2))}`;


const totalRow = document.createElement("div");
totalRow.className = "output-row";
totalRow.innerHTML = `<span class="output-label">Tổng giá:</span> ${getTotalPrice()}`;


const listRow = document.createElement("div");
listRow.className = "output-row";
listRow.innerHTML = `<span class="output-label">Tên sản phẩm > 700:</span> ${getExpensiveProducts().join(", ")}`;


const allRow = document.createElement("pre");
allRow.textContent = "Danh sách sản phẩm sau khi thêm:\n" + JSON.stringify(products, null, 2);


out.appendChild(productRow);
out.appendChild(totalRow);
out.appendChild(listRow);
out.appendChild(allRow);
}

const btn = document.getElementById("runBtn");
btn.addEventListener("click", renderResult);