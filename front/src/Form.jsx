import {
  Button,
  InputAdornment,
  TextField,
  MenuItem,
  Box,
  Grid,
} from "@mui/material";

import RestaurantIcon from "@mui/icons-material/Restaurant";
export function MealForm({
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
    handleAdd();
  }

  return (
    <>
      <Box component="form" onSubmit={handleSubmit}>
        {/* フォームのところに↑これ必要ってどこかで見た */}
        <Grid
          container
          spacing={2}
          sx={{ width: "90%", margin: "12px auto", textAlign: "center" }}
        >
          <Grid size={4}>
            {/* 1行の合計が12で3列に分けたいので4 */}
            <TextField
              label="いつ"
              select
              name="selectedCategory"
              value={category}
              fullWidth
              onChange={(e) => setCategory(e.target.value)}
              required
              // required必須入力
            >
              <MenuItem value="">選択してください</MenuItem>
              <MenuItem value="朝">朝</MenuItem>
              <MenuItem value="昼">昼</MenuItem>
              <MenuItem value="夜">夜</MenuItem>
              <MenuItem value="間食">間食</MenuItem>
              {/* 選択できるように */}
            </TextField>
          </Grid>

          <Grid size={4}>
            <TextField
              label="店舗・レストラン名"
              type="text"
              placeholder="Bellmart"
              value={store}
              fullWidth
              onChange={(e) => setStore(e.target.value)}
              required
            />
          </Grid>

          <Grid size={4}>
            <TextField
              label="食べたもの"
              type="text"
              placeholder="例:パン"
              value={food}
              fullWidth
              onChange={(e) => setFood(e.target.value)}
              required
            />
          </Grid>

          <Grid size={4}>
            <TextField
              label="金額"
              type="number"
              placeholder="例:500"
              value={price}
              fullWidth
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">円</InputAdornment>
                  ),
                },
              }}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </Grid>

          <Grid size={4}>
            <TextField
              label="カロリー"
              type="number"
              placeholder="例:300"
              value={kcal}
              fullWidth
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">Kcal</InputAdornment>
                  ),
                },
              }}
              onChange={(e) => setKcal(e.target.value)}
              required
            />
          </Grid>
          <Grid size={4}>
            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{ height: 57 }}
              endIcon={<RestaurantIcon />}
            >
              食事追加
            </Button>
            {/* variant="contained"で背景色と影がついた塗りつぶしボタン */}
          </Grid>
        </Grid>
      </Box>
    </>
  );
}
