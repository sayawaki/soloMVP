/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  // Deletes ALL existing entries
  await knex("meal").del();
  await knex("meal").insert([
    {
      eat_date: "2026-12-15",
      category: "朝",
      store_name: "Bellmart",
      food_name: "おにぎりとマフィン",
      price: 468,
      kcal: null,
    },
    {
      eat_date: "2026-12-15",
      category: "昼",
      store_name: "Bellmart",
      food_name: "鮭弁当",
      price: 850,
      kcal: 680,
    },
    {
      eat_date: "2026-12-15",
      category: "夜",
      store_name: "小谷姐姐",
      food_name: "麻辣湯",
      price: 1680,
      kcal: 800,
    },
  ]);
};
