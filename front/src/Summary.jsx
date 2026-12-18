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
}) {
  //   function handleSubmit(e) {
  //     e.preventDefault();
  //   }

  return (
    <>
      <Grid
        container
        spacing={2}
        sx={{ width: "90%", margin: "12px auto", textAlign: "center" }}
      >
        <Grid size="grow">
          <h2>
            <Typography color="info" variant="subtitle2" sx={{ m: 1 }}>
              今日の自己負担額
            </Typography>
            {totalDayPriceSubtract700}円<br />
            <Typography color="textPrimary" variant="subtitle2" sx={{ m: 1 }}>
              （支払総額{totalDayPrice}円 - 補助700円）
            </Typography>
          </h2>
        </Grid>
        <Grid size="grow">
          <h2>
            <Typography color="secondary" variant="subtitle2" sx={{ m: 1 }}>
              今月の自己負担額
            </Typography>
            {totalMonthPriceSubtract700}円<br />
            <Typography color="textPrimary" variant="subtitle2" sx={{ m: 1 }}>
              （支払総額
              {totalMonthPrice}円 - 補助{month700}円）
            </Typography>
          </h2>
        </Grid>
        <Grid size="grow">
          <h2>
            <Typography color="secondary" variant="subtitle2" sx={{ m: 1 }}>
              今月の平均摂取カロリー
            </Typography>
            {`${aveKcal}kcal`}
          </h2>
        </Grid>
        <Grid size="grow">
          <h2>
            <Typography color="error" variant="subtitle2" sx={{ m: 1 }}>
              月間残高
            </Typography>
            {monthlyBalance}円<br />
            <Typography color="textPrimary" variant="subtitle2" sx={{ m: 1 }}>
              （残り{remainingDays}日 {dailyAmount}円/日）{" "}
            </Typography>
          </h2>
        </Grid>
      </Grid>
    </>
  );
}
