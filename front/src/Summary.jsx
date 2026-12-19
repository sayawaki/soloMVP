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
  Stack,
  Card,
  CardContent,
} from "@mui/material";

export function MealSummary({
  totalDayPriceSubtract700,
  totalDayPrice,
  totalMonthPriceSubtract700,
  totalMonthPrice,
  month700,
  aveKcal,
  monthlyBalance,
  remainingDays,
  dailyAmount,
  todayRate,
  monthRate,
  monthAndDay,
  onlyMonth,
  textColor,
}) {
  return (
    <>
      <Grid
        container
        spacing={2}
        sx={{
          width: "90%",
          margin: "30px auto",
          textAlign: "center",
        }}
      >
        {/* ↑カードを横並びにするためにSettingからそのままコピペ */}

        <Card variant="outlined" sx={{ width: 238, borderColor: "black" }}>
          {/* ４つをカードにした */}
          <Grid size="grow">
            {/* grow均等割付け */}
            {/* Typographyは一貫性のあるレイアウトを実現するために、互いにうまく調和する限られたフォントサイズを提供by公式 */}
            {/* Typographyで上下に小見出しがつけられた */}
            {/* colorは公式サイトに載ってた */}
            {/* variantはテーマのタイポグラフィを適用するby公式サイト */}
            {/* sxはマージン。muiはm表記by公式サイト */}
            <Typography
              color="primary"
              variant="body2"
              sx={{ m: 1, fontWeight: "bold" }}
            >
              {monthAndDay}の自己負担額
            </Typography>
            <Typography
              color={textColor(todayRate)}
              // 割合で文字色変化させるように。バーと同じ関数そのまま使用
              variant="h4"
              sx={{ m: 1, fontWeight: "bold" }}
            >
              {totalDayPriceSubtract700.toLocaleString("ja-JP")}円
              {/* toLocaleStringは表示する段階でつける。計算の時につけたらNaNになった。ロケールを省略せずにja-JPと書くのが安全らしい */}
            </Typography>
            {/* 実際の金額表示をpタグでしていたけどTypographyに統一した */}
            <Typography
              color="textPrimary"
              variant="body2"
              sx={{ m: 1, fontSize: 13 }}
            >
              （支払総額{totalDayPrice.toLocaleString("ja-JP")}円 - 補助700円）
            </Typography>
          </Grid>
        </Card>
        <Card variant="outlined" sx={{ width: 238, borderColor: "black" }}>
          <Grid size="grow">
            <Typography
              color="secondary"
              variant="body2"
              sx={{ m: 1, fontWeight: "bold" }}
            >
              {onlyMonth}月の自己負担額
            </Typography>
            <Typography
              color={textColor(monthRate)}
              variant="h4"
              sx={{ m: 1, fontWeight: "bold" }}
            >
              {totalMonthPriceSubtract700.toLocaleString("ja-JP")}円<br />
            </Typography>
            <Typography
              color="textPrimary"
              variant="body2"
              sx={{ m: 1, fontSize: 13 }}
            >
              （支払総額
              {totalMonthPrice.toLocaleString("ja-JP")}円 - 補助
              {month700.toLocaleString()}円）
            </Typography>
          </Grid>
        </Card>
        <Card variant="outlined" sx={{ width: 238, borderColor: "black" }}>
          <Grid size="grow">
            <Typography
              color="textPrimary"
              variant="body2"
              sx={{ m: 1, fontWeight: "bold" }}
            >
              {onlyMonth}月の平均摂取カロリー
            </Typography>
            <Typography
              color="textPrimary"
              variant="h4"
              sx={{ m: 1, fontWeight: "bold" }}
            >{`${aveKcal}kcal`}</Typography>
          </Grid>
        </Card>
        <Card variant="outlined" sx={{ width: 238, borderColor: "black" }}>
          <Grid size="grow">
            <Typography
              color="error"
              variant="body2"
              sx={{ m: 1, fontWeight: "bold" }}
            >
              月間残高
            </Typography>
            <Typography
              color="textPrimary"
              variant="h4"
              sx={{ m: 1, fontWeight: "bold" }}
            >
              {monthlyBalance.toLocaleString("ja-JP")}円<br />
            </Typography>
            <Typography
              color="textPrimary"
              variant="body2"
              sx={{ m: 1, fontSize: 13 }}
            >
              （残り{remainingDays}日 {dailyAmount.toLocaleString("ja-JP")}
              円/日）{" "}
            </Typography>
          </Grid>
        </Card>
      </Grid>
    </>
  );
}
