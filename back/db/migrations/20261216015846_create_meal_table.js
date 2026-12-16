/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable("meal", function (table) {
    table.increments("id").primary();
    table.date("eat_date").notNullable();
    table.string("category").notNullable();
    table.string("store_name").notNullable();
    table.string("food_name").notNullable();
    table.integer("price").notNullable();
    table.integer("kcal");
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.dropTable("meal");
};
