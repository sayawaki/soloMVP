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

export function SettingForm({
  dayBudget,
  setDayBudget,
  subjectDay,
  setSubjectDay,
  monthBudget,
}) {
  //一応リロード防止
  function handleSubmit(e) {
    e.preventDefault();
  }

  return (
    <>
      <Box component="form" onSubmit={handleSubmit}>
        {/* サイトそのまま */}
        <Grid
          container
          spacing={2}
          sx={{ width: "90%", margin: "20px auto", textAlign: "center" }}
        >
          <Grid size="grow">
            <Box>
              <Typography
                color="info"
                variant="body2"
                sx={{ m: 1, fontWeight: "bold" }}
              >
                1日の予算上限（700円控除後）
              </Typography>
              <TextField
                type="text"
                //入力フォームでカンマ区切りにしたい場合はnumberじゃなくてtextにする
                placeholder="1,000"
                value={
                  dayBudget ? Number(dayBudget).toLocaleString("ja-JP") : ""
                }
                // 予算がある場合はカンマ区切りにする。ない場合はnullを何となく入れてみたらおけぽい
                // カンマ区切りにならなかったのでNumber入れたらなった。type="text"に変えたからNumberに戻している感じ？
                fullWidth
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">円</InputAdornment>
                      // 入力フォームの後ろに単位・文字をつけられる
                    ),
                  },
                }}
                onChange={(e) => setDayBudget(e.target.value)}
              />
            </Box>
          </Grid>
          <br />
          <Grid size="grow">
            <Box>
              <Typography
                color="textSecondary"
                variant="body2"
                sx={{ m: 1, fontWeight: "bold" }}
              >
                対象日数
              </Typography>
              <TextField
                type="number"
                value={subjectDay}
                fullWidth
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">日</InputAdornment>
                    ),
                  },
                }}
                onChange={(e) => setSubjectDay(e.target.value)}
              />
            </Box>
          </Grid>
          <br />
          <Grid size="grow">
            <Box>
              <Typography
                color="secondary"
                variant="body2"
                sx={{ m: 1, fontWeight: "bold" }}
              >
                今月の予算上限（700円控除後）
              </Typography>
              <TextField
                value={monthBudget.toLocaleString("ja-JP")}
                fullWidth
                slotProps={{
                  input: {
                    readOnly: true,
                    endAdornment: (
                      <InputAdornment position="end">円</InputAdornment>
                    ),
                  },
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Box>
    </>
  );
}
