const path = require("path");
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
// 自分が設定しない限り左側には何も入らない
const environment = process.env.NODE_ENV || "development";
const config = require("./knexfile")[environment];
const knex = require("knex")(config);

function setupServer() {
  app.use(express.json());
  app.use(express.static(path.join(__dirname, "/public")));

  //バックエンドとフロントエンドが繋がっているのか確認するため実行
  app.get("/api", async (req, res) => {
    const meals = await knex("meal").select("*").orderBy("id", "asc");
    res.send(meals);
    // JSON形式にしている okの場合は自動で200がつく
  });

  //新規登録した場合
  app.post("/api", async (req, res) => {
    const { eat_date, category, store_name, food_name, price, kcal } = req.body;
    // リクエストで来たもののbodyからカラムを取り出している。分割代入
    const [newMeal] = await knex("meal")
      // []にしている方がいいらしい。1番目のデータだけ取り出している？
      .insert({
        eat_date,
        category,
        store_name,
        food_name,
        price,
        kcal,
      })
      // ①insertで取り出したデータをmealテーブルに入れている。knexでDBの複数のカラムへ一括登録。②returningで取得
      .returning("*");
    res.send(newMeal);
  });

  //削除した場合
  app.delete("/api/:id", async (req, res) => {
    const id = req.params.id;
    // またはconst{id} = req.params
    await knex("meal").where("id", id).del();
    res.send("削除が完了しました");
  });

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
  return app;
}

module.exports = {
  setupServer,
};
