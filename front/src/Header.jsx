import { AppBar, Toolbar, Box, Typography } from "@mui/material";

import RestaurantIcon from "@mui/icons-material/Restaurant";

export function MealHeader({ today }) {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <RestaurantIcon sx={{ display: { xs: "none", md: "flex" }, mr: 1 }} />
          <Typography variant="h5" component="div" sx={{ fontWeight: 900 }}>
            WEWORK MEAL LOG
          </Typography>
          <Typography variant="h6" sx={{ ml: "auto" }}>
            {today}
          </Typography>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
