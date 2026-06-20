let btn = document.getElementById("btn");
let users = document.getElementById("users");
let userBox = document.getElementById("user__box");
console.log(btn, users);

btn.addEventListener("click", () => {
  fetch("https://dummyjson.com/products")
    .then((res) => res.json())
    .then((data) => {
      users.innerHTML = data.products.map(
        (product) => `
        <div class = "box">
         <img class ="img" src="${product.thumbnail}" alt="" />
         <h1 class="title">${product.title}</h1>
         <h3 class="subtitle">${product.description}</h3>
         <em class = "em">${product.stock}</em>
         <p class = "rating">${product.rating}</p>
         <i class = "category">${product.category}</i>
         <q class = "tags">${product.tags}</q>
      </div>
      `,
      );
    })
    .catch((err) => console.error(err));
});
btn.addEventListener("dblclick", () => {
  users.style.display = "none";
});
