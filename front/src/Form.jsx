import { Button } from "@mui/material";
import { Input } from "@mui/material";

export function MealForm({
  // date,
  // setDate,
  category,
  setCategory,
  store,
  setStore,
  food,
  setFood,
  price,
  setPrice,
  kcal,
  setKcal,
  handleAdd,
}) {
  //リロード防止
  function handleSubmit(e) {
    e.preventDefault();
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        いつ
        <select
          name="selectedCategory"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        >
          <option value="">選択してください</option>
          <option value="朝">朝</option>
          <option value="昼">昼</option>
          <option value="夜">夜</option>
          <option value="間食">間食</option>
        </select>
      </label>
      <br />
      <label>
        店舗・レストラン名
        <Input
          type="text"
          placeholder="Bellmart"
          value={store}
          onChange={(e) => setStore(e.target.value)}
          required
        />
      </label>
      <br />
      <label>
        食べたもの
        <Input
          type="text"
          placeholder="パン"
          value={food}
          onChange={(e) => setFood(e.target.value)}
          required
        />
      </label>
      <br />
      <label>
        金額（円）
        <Input
          type="number"
          placeholder="例:500"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
      </label>
      <br />
      <label>
        カロリー（Kcal）
        <Input
          type="number"
          placeholder="例:300"
          value={kcal}
          onChange={(e) => setKcal(e.target.value)}
          required
        />
      </label>
      <br />

      <Button type="submit" onClick={() => handleAdd()}>
        + 食事追加
      </Button>
    </form>
  );
}
