import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";
import WbTwilightIcon from "@mui/icons-material/WbTwilight"; //朝
import LightModeIcon from "@mui/icons-material/LightMode"; //昼
import ModeNightIcon from "@mui/icons-material/ModeNight"; //夜
import IcecreamIcon from "@mui/icons-material/Icecream"; //間食アイコン
import { Typography, Box, Stack, List, ListItem, Chip } from "@mui/material";

//chipに色をつけるための関数（朝昼夜のカテゴリ）
const categotyIcon = (category) => {
  if (category === "朝") return "error";
  if (category === "昼") return "warning";
  if (category === "夜") return "primary";
  return "secondary";
};

//chipにアイコンをつけるための関数（朝昼夜のカテゴリ）
const categotyIcon2 = (category) => {
  if (category === "朝") return <WbTwilightIcon />;
  if (category === "昼") return <LightModeIcon />;
  if (category === "夜") return <ModeNightIcon />;
  return <IcecreamIcon />;
  // </>つけないと表示されなかった
};

export function MealList({ today, todayLists, handleDelete }) {
  return (
    <>
      <Typography
        variant="body1"
        sx={{ m: 1, fontWeight: "bold", color: "black" }}
      >
        {`${today}の食事履歴`}
      </Typography>

      {todayLists.length > 0 ? (
        // 今日の食事履歴があったら
        <List
          sx={{
            bgcolor: "background.paper",
            display: "flex",
            flexDirection: "column",
            gap: 2,
            ml: 2,
            mr: 2,
          }}
        >
          {todayLists.map((meal) => (
            // 今日の食事履歴を一つずつ見ていく
            <ListItem
              key={meal.id}
              // リスト表示するにはmapとkeyを使用する
              sx={{ border: "1px solid #cfcfcf", borderRadius: 1 }}
              secondaryAction={
                //secondaryActionで右端に表示できるby公式サイト
                <IconButton
                  // muiのやつ。アイコン表示できる
                  aria-label="delete"
                  type="button"
                  onClick={() => {
                    handleDelete(meal.id);
                    // ゴミ箱のアイコンをクリックしたらAppのhandleDelete関数が実行される
                  }}
                >
                  <DeleteIcon />
                  {/* ゴミ箱のやつ */}
                </IconButton>
              }
            >
              <Chip
                label={meal.category}
                variant="outlined"
                color={categotyIcon(meal.category)}
                icon={categotyIcon2(meal.category)}
                sx={{ m: 2 }}
              />
              {/* 朝昼夜のアイコンと色の関数を作ってそれを適用させてアイコン風にしている */}
              <Stack
                spacing={2}
                direction="row"
                sx={{
                  width: "100%",
                  color: "black",
                  fontWeight: "bold",
                }}
              >
                {/* 👆横一列に並べるために */}
                <Box
                  sx={{
                    flex: 1, // 余ったスペースに合わせて伸縮
                    minWidth: 0, // 中身のテキストが長くても枠が縮むようにする
                  }}
                >
                  {meal.store_name}
                </Box>
                <Box
                  sx={{
                    flex: 1,
                    minWidth: 0,
                  }}
                >
                  {meal.food_name}
                </Box>
                <Box
                  sx={{
                    flex: 1,
                    minWidth: 0,
                  }}
                >
                  {`${meal.price.toLocaleString("ja-JP")}円`}
                </Box>
                <Box
                  sx={{
                    flex: 1,
                    minWidth: 0,
                  }}
                >{`${meal.kcal.toLocaleString("ja-JP")}kcal`}</Box>
              </Stack>
            </ListItem>
          ))}
        </List>
      ) : (
        // 今日の食事履歴がなかった場合の処理
        <p>記録なし</p>
      )}
    </>
  );
}
