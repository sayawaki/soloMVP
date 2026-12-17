import { LinearProgress, Box, makeStyles, Typography } from "@mui/material";
export function MealGraph({
  totalDayPriceSubtract700,
  dayBudget,
  totalMonthPriceSubtract700,
  monthBudget,
}) {
  //今日どれくらい使っているかの割合を出す
  const todayRate = Math.floor(
    (Number(totalDayPriceSubtract700) / Number(dayBudget)) * 100,
  );
  console.log(todayRate);
  //今月どれくらい使っているかの割合を出す
  // const monthRate = Math.floor(())
  return (
    <Box sx={{ width: 100, margin: 10 }}>
      <LinearProgress variant="determinate" value={80} />
    </Box>
  );
  //バージョン古いかも
  //   const useStyle = makeStyles({
  //     root: {
  //       width: "100%",
  //     },
  //   });
  return <></>;
}
