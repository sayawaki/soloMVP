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
        <Grid
          container
          spacing={2}
          sx={{ width: "90%", margin: "12px auto", textAlign: "center" }}
        >
          <Grid size="grow">
            <Box>
              <Typography color="info" variant="subtitle2" sx={{ m: 1 }}>
                1日の予算上限（700円控除後）
              </Typography>
              <TextField
                type="number"
                placeholder="1000"
                value={dayBudget}
                fullWidth
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">円</InputAdornment>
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
                variant="subtitle2"
                sx={{ m: 1 }}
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
              <Typography color="secondary" variant="subtitle2" sx={{ m: 1 }}>
                今月の予算上限（700円控除後）
              </Typography>
              <TextField
                value={monthBudget}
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
