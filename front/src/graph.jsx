import { LinearProgress, Box, Typography, Grid, Stack } from "@mui/material";
export function MealGraph({
  monthAndDay,
  onlyMonth,
  todayRate,
  monthRate,
  totalDayPriceSubtract700,
  totalMonthPriceSubtract700,
  dayBudget,
  monthBudget,
  textColor,
  progressColor,
}) {
  //残高の計算(今日)
  const todayBalance = dayBudget - totalDayPriceSubtract700;
  // console.log(todayBalance);

  //残高の計算(今月)
  const monthBalance = monthBudget - totalMonthPriceSubtract700;
  // console.log(monthBalance);

  return (
    <Box sx={{ width: "90%", margin: "10px auto" }}>
      {/* サイト参考 */}
      <Grid
        container
        spacing={2}
        sx={{
          width: "100%",
          margin: "30px auto",
          textAlign: "center",
        }}
      >
        {/* 👇左のグラフ */}
        <Grid size="grow">
          {/* <Paper elevation={1}> */}
          <Box component="section" sx={{ p: 2, border: "1px solid #cfcfcf" }}>
            {/* ↑公式サイトコピペ 波線を実線にしたくらい*/}
            <Stack direction="row" sx={{ justifyContent: "space-between" }}>
              {/* Stackで使用状況と金額を横並びにする、justifyContent: "space-between"で左右に配置してくれる */}
              <Typography
                variant="subtitle2"
                color="textPrimary"
                sx={{ m: 1, fontWeight: "bold" }}
              >{`${monthAndDay}の使用状況`}</Typography>
              <Typography
                variant="subtitle2"
                color="textPrimary"
                sx={{ m: 1, fontWeight: "bold" }}
              >
                {/* 今日の使用金額だけ関数使用させたかったのに/の前後でどっちも適用されたから親のTypography作ったらいけた。ネスト */}
                <Typography
                  component="span"
                  // ↑色を変えたい部分だけを指定
                  color={textColor(todayRate)}
                  variant="subtitle2"
                  sx={{ m: 1, fontWeight: "bold" }}
                >
                  {`${totalDayPriceSubtract700.toLocaleString()}円`}
                </Typography>
                {`/ ${dayBudget.toLocaleString()}円`}{" "}
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={todayRate}
              color={progressColor(todayRate)}
              sx={{ height: 12 }}
            />
            <Stack direction="row" sx={{ justifyContent: "space-between" }}>
              <Typography
                variant="subtitle2"
                color="textPrimary"
                sx={{ m: 1, fontWeight: "bold" }}
              >
                残り{todayBalance.toLocaleString()}円
              </Typography>
              <Typography
                variant="subtitle2"
                color={textColor(todayRate)}
                sx={{ m: 1, fontWeight: "bold" }}
              >
                {todayRate}%
              </Typography>
            </Stack>
          </Box>
        </Grid>
        {/* 👇右のグラフ */}
        <Grid size="grow">
          <Box component="section" sx={{ p: 2, border: "1px solid #cfcfcf" }}>
            <Stack direction="row" sx={{ justifyContent: "space-between" }}>
              <Typography
                variant="subtitle2"
                color="textPrimary"
                sx={{ m: 1, fontWeight: "bold" }}
              >{`${onlyMonth}月の使用状況`}</Typography>
              <Typography
                variant="subtitle2"
                color="textPrimary"
                sx={{ m: 1, fontWeight: "bold" }}
              >
                <Typography
                  variant="subtitle2"
                  component="span"
                  color={textColor(monthRate)}
                  sx={{ m: 1, fontWeight: "bold" }}
                >{`${totalMonthPriceSubtract700.toLocaleString()}円`}</Typography>
                {`/ ${monthBudget.toLocaleString()}円`}
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={monthRate}
              color={progressColor(monthRate)}
              sx={{ height: 12 }}
            />
            <Stack direction="row" sx={{ justifyContent: "space-between" }}>
              <Typography
                variant="subtitle2"
                color="textPrimary"
                sx={{ m: 1, fontWeight: "bold" }}
              >
                残り{monthBalance.toLocaleString()}円
              </Typography>
              <Typography
                variant="subtitle2"
                color={textColor(monthRate)}
                sx={{ m: 1, fontWeight: "bold" }}
              >
                {monthRate}%
              </Typography>
            </Stack>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
