import { LinearProgress, Box, Typography } from "@mui/material";
export function MealGraph({ today, onlyMonth, todayRate, monthRate }) {
  //80%以上で黄色、100%以上で赤色になるように
  const progressColor = (progress) => {
    if (progress >= 100) return "error"; //erororで赤色になるらしい
    if (progress >= 80) return "warning"; //warningで黄色系らしい
    return "primary"; //primaryで青色系らしい
  };

  return (
    <Box sx={{ width: "80%", margin: 10 }}>
      <p>{`${today}の使用状況   ${todayRate}%`}</p>
      <LinearProgress
        variant="determinate"
        value={todayRate}
        color={progressColor(todayRate)}
        sx={{ height: 12 }}
      />
      <p>{`${onlyMonth}月の使用状況   ${monthRate}%`}</p>
      <LinearProgress
        variant="determinate"
        value={monthRate}
        color={progressColor(monthRate)}
        sx={{ height: 12 }}
      />
    </Box>
  );
}
