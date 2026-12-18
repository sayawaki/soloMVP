import {
  Button,
  Input,
  InputAdornment,
  TextField,
  MenuItem,
  Typography,
  Box,
  Paper,
  Grid,
} from "@mui/material";

import RestaurantIcon from "@mui/icons-material/Restaurant";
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
    handleAdd();
  }

  return (
    <>
      <Box component="form" onSubmit={handleSubmit}>
        <Grid
          container
          spacing={2}
          sx={{ width: "90%", margin: "12px auto", textAlign: "center" }}
        >
          <label>
            <TextField
              label="いつ"
              select
              name="selectedCategory"
              value={category}
              sx={{ width: 300 }}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <MenuItem value="">選択してください</MenuItem>
              <MenuItem value="朝">朝</MenuItem>
              <MenuItem value="昼">昼</MenuItem>
              <MenuItem value="夜">夜</MenuItem>
              <MenuItem value="間食">間食</MenuItem>
            </TextField>
          </label>
          <br />
          <label>
            <TextField
              label="店舗・レストラン名"
              type="text"
              placeholder="Bellmart"
              value={store}
              sx={{ width: 300 }}
              onChange={(e) => setStore(e.target.value)}
              required
            />
          </label>
          <br />
          <label>
            <TextField
              label="食べたもの"
              type="text"
              placeholder="例:パン"
              value={food}
              sx={{ width: 300 }}
              onChange={(e) => setFood(e.target.value)}
              required
            />
          </label>
          <br />
          <label>
            <TextField
              label="金額"
              type="number"
              placeholder="例:500"
              value={price}
              sx={{ width: 300 }}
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
          </label>
          <br />
          <label>
            <TextField
              label="カロリー"
              type="number"
              placeholder="例:300"
              value={kcal}
              sx={{ width: 300 }}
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
          </label>
          <br />

          <Button
            type="submit"
            variant="contained"
            sx={{ width: 300 }}
            endIcon={<RestaurantIcon />}
          >
            食事追加
          </Button>
          {/* variant="contained"で背景色と影がついた塗りつぶしボタン */}
        </Grid>
      </Box>
    </>
  );
}
