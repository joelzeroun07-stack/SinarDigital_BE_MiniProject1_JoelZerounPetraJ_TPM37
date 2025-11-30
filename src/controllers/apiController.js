import fs from "fs";
import path from "path";
import helpers from "../utils/helpers.js";

const dataPath = path.resolve("data/data.json");

export const home = (req, res) => {
  res.send(`
    <h1>Halo, Selamat Datang di List Makanan Favorit Kamu!</h1>

    <a href="/add-food">Tambah Makanan Favorit</a> <br>
    <a href="/foods">Lihat List Makanan Favorit</a> <br>
    <a href="/foods">Hapus Makanan Dari List Favorit</a>
  `);
};



export const formPage = (req, res) => {
  res.send(`
    <h2>Tambah Makanan Favorit</h2>
    <a href="/">Kembali ke Home</a>
    <br><br>
    <form action="/api/add" method="POST">
      <input type="text" name="name" placeholder="Nama Makanan"/><br>
      <input type="number" name="rating" placeholder="Rating (1-5)"/><br>
      <button type="submit">Kirim</button>
    </form>
  `);
};


export const listFoods = (req, res) => {
  const file = fs.readFileSync(dataPath);
  const foods = JSON.parse(file);

  let html = `
    <h1>Daftar Makanan Favorit Kamu!</h1>
    <a href="/">Kembali ke Home</a>
    <ul>
  `;

  foods.forEach(item => {
    html += `
      <li>
        ${item.name} (Rating: ${item.rating})
        <button onclick="deleteFood(${item.id})">Delete</button>
      </li>
    `;
  });

  html += `
    </ul>

    <script>
  function deleteFood(id) {
    const yakin = confirm("Yakin makanannya mau kamu hapus?");

    if (!yakin) {
      return; // user pencet cancel → batal hapus
    }

    fetch('/api/delete/' + id, { method: 'DELETE' })
      .then(res => res.json())
      .then(data => {
        alert("Makanan berhasil dihapus!");
        window.location.reload();
      });
  }
</script>

  `;

  res.send(html);
};


export const addFood = (req, res) => {
  const file = fs.readFileSync(dataPath);
  const foods = JSON.parse(file);

  let { name, rating } = req.body;
  rating = Number(rating);

  let finalRating = rating;
  if (rating > 5) finalRating = "5+";
  if (rating < 1) finalRating = "1-";

  const newFood = {
    id: Date.now(),
    name,
    rating: finalRating
  };

  foods.push(newFood);

  fs.writeFileSync(dataPath, JSON.stringify(foods, null, 2));

  res.send(`
    <h2>${newFood.name} dengan rating ${newFood.rating} berhasil ditambahkan!</h2>
    <a href="/">Kembali ke Home</a><br>
    <a href="/foods">Lihat List Makanan Favorit</a><br>
    <a href="/add-food">Tambah Data Lagi</a>
  `);
};

export const deleteFood = (req, res) => {
  const file = fs.readFileSync(dataPath);
  let foods = JSON.parse(file);

  const id = Number(req.params.id);

  // Hapus data yang ID-nya sama
  foods = foods.filter(item => item.id !== id);

  fs.writeFileSync(dataPath, JSON.stringify(foods, null, 2));

  res.json({ message: "Food deleted", id });
};
