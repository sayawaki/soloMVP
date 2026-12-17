export function MealSummary({
  totalDayPriceSubtract700,
  totalDayPrice,
  totalMonthPriceSubtract700,
  totalMonthPrice,
  month700,
  aveKcal,
}) {
  //   function handleSubmit(e) {
  //     e.preventDefault();
  //   }

  return (
    <>
      <h2>
        今日の自己負担額:
        {totalDayPriceSubtract700}円（支払総額{totalDayPrice}円 - 補助700円）
      </h2>
      <h2>
        今月の自己負担額:{totalMonthPriceSubtract700}円（支払総額
        {totalMonthPrice}円 - 補助{month700}円）
      </h2>
      <h2>今月の平均摂取カロリー: {`${aveKcal}kcal`}</h2>
    </>
  );
}
