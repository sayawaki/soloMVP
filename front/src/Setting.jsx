export function SettingForm({
  dayBudget,
  setDayBudget,
  subjectDay,
  setSubjectDay,
}) {
  //一応リロード防止
  function handleSubmit(e) {
    e.preventDefault();
  }

  const monthBudget = Number(dayBudget) * Number(subjectDay);
  return (
    <form onSubmit={handleSubmit}>
      <label>
        1日の予算上限（700円控除後）
        <input
          type="number"
          placeholder="1000"
          value={dayBudget}
          onChange={(e) => setDayBudget(e.target.value)}
        ></input>
        円
      </label>
      <br />
      <label>
        対象日数
        <input
          type="number"
          value={subjectDay}
          onChange={(e) => setSubjectDay(e.target.value)}
        ></input>
        日
      </label>
      <br />
      <label>
        今月の予算上限（700円控除後）<output>{monthBudget}円</output>
      </label>
    </form>
  );
}
