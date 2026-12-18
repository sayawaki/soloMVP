import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";

export function MealList({ today, todayLists, formatData, handleDelete }) {
  //一応リロード防止
  //   function handleSubmit(e) {
  //     e.preventDefault();
  //   }

  return (
    <>
      <p>{`${today}の食事履歴`}</p>
      <div className="meal_list">
        {todayLists.length > 0 ? (
          <ul style={{ listStyle: "none", paddingLeft: 0 }}>
            {todayLists.map((meal) => (
              <li key={meal.id}>
                {meal.category}
                {formatData(meal.eat_date)}
                {meal.store_name}
                {meal.food_name}
                {`${meal.price}円`}
                {`${meal.kcal}kcal`}

                <IconButton
                  aria-label="delete"
                  type="button"
                  onClick={() => {
                    handleDelete(meal.id);
                  }}
                >
                  <DeleteIcon />
                </IconButton>
              </li>
            ))}
          </ul>
        ) : (
          <p>記録なし</p>
        )}
      </div>
    </>
  );
}
