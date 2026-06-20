
let token = "";

async function login(){
  const res = await fetch("http://localhost:5000/api/auth/login",{
    method:"POST",
    headers:{'Content-Type':'application/json'},
    body: JSON.stringify({username: u.value, password: p.value})
  });

  const data = await res.json();
  token = data.token;
  loadProducts();
}

async function loadProducts(){
  const res = await fetch("http://localhost:5000/api/products");
  const data = await res.json();

  document.getElementById("products").innerHTML =
    data.map(p=> `<div>${p.name} - ${p.price}</div>`).join("");
}
