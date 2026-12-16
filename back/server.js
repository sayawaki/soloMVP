const path = require("path");
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
const environment = process.env.NODE_ENV || "development";
const config = require("./knexfile")[environment];
const knex = require("knex")(config);

app.use(express.json());
app.use(express.static(path.join(__dirname, "/public")));

// app.get("/api", (req, res) => {
//   res.send("Hello, World!");
// });

//バックエンドとフロントエンドが繋がっているのか確認するため実行
app.get("/api", async (req, res) => {
  const meals = await knex("meal").select("*").orderBy("id", "asc");
  res.send(meals);
});

//新規登録した場合
app.post("/api", async (req, res) => {
  const { eat_date, category, store_name, food_name, price, kcal } = req.body;
  const [newMeal] = await knex("meal")
    .insert({
      eat_date,
      category,
      store_name,
      food_name,
      price,
      kcal,
    })
    .returning("*");
  console.log(newMeal);
  res.send(newMeal);
});

//削除した場合
app.delete("/api/:id", async (req, res) => {
  const { id } = req.params;
  await knex("meal").where("id", id).del();
  res.send("削除が完了しました");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// table.increments("id").primary();
// table.date("eat_date").notNullable();
// table.string("category").notNullable();
// table.string("store_name").notNullable();
// table.string("food_name").notNullable();
// table.integer("price").notNullable();
// table.integer("kcal");
