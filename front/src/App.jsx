import "./App.css";
import { useEffect, useState } from "react";
import { MealForm } from "./Form";
import { SettingForm } from "./Setting";
import { MealList } from "./List";
import { MealSummary } from "./Summary";
import { MealGraph } from "./Graph";
import { BudgetAlert } from "./Alert";
import Divider from "@mui/material/Divider";

function App() {
  const [meals, setMeal] = useState([]);
  // console.log(meals);
  const [date, setDate] = useState(""); //使ってるのか分からない
  const [category, setCategory] = useState("");
  const [store, setStore] = useState("");
  const [food, setFood] = useState("");
  const [price, setPrice] = useState("");
  const [kcal, setKcal] = useState("");

  //月の切り替えをしたい
  // const [targetMonth, setTargetMonth] = useState(() => {});

  //更新しても消えないようにしたい
  const [dayBudget, setDayBudget] = useState(() => {
    return JSON.parse(localStorage.getItem("dayBudget") ?? "");
  }); // 1日の予算上限
  const [subjectDay, setSubjectDay] = useState(() => {
    return JSON.parse(localStorage.getItem("subjectDay") ?? 20);
  }); //対象の日数(出勤日)

  //データをローカルストレージに保存
  useEffect(() => {
    localStorage.setItem("dayBudget", JSON.stringify(dayBudget));
  }, [dayBudget]);
  useEffect(() => {
    localStorage.setItem("subjectDay", JSON.stringify(subjectDay));
  }, [subjectDay]);

  //fetchでデータを読み込んでくる ok
  useEffect(() => {
    async function loadDatabase() {
      try {
        const res = await fetch("/api");
        // console.log(res);
        const allMealData = await res.json();
        // console.log(allMealData); //[{}, {}, {}]の形
        setMeal(allMealData);
      } catch (err) {
        console.error(err);
      }
    }
    loadDatabase();
  }, []);

  //日付をyyyy/mm/dd形式にする(DBの日付と誤差があるのは一旦無視)
  const formatData = (eat_date) => {
    return new Date(eat_date).toLocaleDateString("ja-jp", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  };
  //今日の分だけをリストに表示したい（リストと今日の自己負担額）
  const now = new Date();
  const today = formatData(now); //上で作った関数を使用してyyyy/mm/dd形式にしている
  const todayLists = meals.filter(
    (list) => formatData(list.eat_date) === today,
  );
  // console.log(todayLists); //[{}, {}, {}]

  //今月の分だけを絞り込んで表示する（今月の自己負担額と今月の平均摂取カロリー）
  const thisMonth = today.slice(0, 7); //yyyy/mm
  // console.log(thisMonth);
  const monthLists = meals.filter(
    (list) => formatData(list.eat_date).slice(0, 7) === thisMonth,
  );
  // console.log(monthLists); //[{}, {}, {}]

  //⚪︎月⚪︎日形式
  const monthAndDay = today.slice(5, 10);
  // console.log(monthAndDay);

  //⚪︎月形式
  const onlyMonth = today.slice(5, 7);
  // console.log(onlyMonth);

  //出社日数の計算
  const officeDay = new Set(monthLists.map((list) => formatData(list.eat_date)))
    .size;
  // console.log(officeDay);

  // 1日分の合計金額の計算
  const totalDayPrice = todayLists.reduce(
    (acc, cur) => acc + Number(cur.price),
    0,
  );
  // console.log(totalDayPrice);

  // 1日分の合計金額から700円の控除をした後の計算
  const totalDayPriceSubtract700 = totalDayPrice - 700;
  // console.log(totalDayPriceSubtract700);

  // 1ヶ月分の合計金額の計算
  const totalMonthPrice = monthLists.reduce(
    (acc, cur) => acc + Number(cur.price),
    0,
  );
  // console.log(totalDayPrice);

  // 1ヶ月分の合計控除額の計算
  const month700 = 700 * officeDay;
  // console.log(month700);

  // 1日分の合計金額から700円の控除をした後の計算
  const totalMonthPriceSubtract700 = totalMonthPrice - 700 * officeDay;
  // console.log(totalMonthPriceSubtract700);

  //平均カロリーの計算
  const aveKcal = Math.floor(
    monthLists.reduce((acc, cur) => acc + Number(cur.kcal), 0) /
      monthLists.length,
  );
  // console.log(aveKcal);

  //月の予算上限
  const monthBudget = Number(dayBudget) * Number(subjectDay);

  //👇Summary.jsxで使う月間残高と残日数と日当たり使用可能金額
  //月間残高(今月の予算上限-今月の自己負担額)
  const monthlyBalance = monthBudget - totalMonthPriceSubtract700;
  // console.log(monthlyBalance);

  //今月あと何日あるかの計算(対象日数-今日までの出社日数)
  const remainingDays = subjectDay - officeDay;
  // console.log(remainingDays);

  //残り日数で日当たり何円使えるかの計算(月間残高/残り日数)
  const dailyAmount = Math.floor(monthlyBalance / remainingDays);
  // console.log(dailyAmount);
  //👆

  //ダイアログ表示　削除したらDBのデータも消えるように
  const handleDelete = async (id) => {
    const result = window.confirm("本当に削除しますか？");
    if (!result) return;
    try {
      const res = await fetch(`/api/${id}`, { method: "DELETE" });
      if (res.ok) {
        setMeal(meals.filter((m) => m.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };
  //今日どれくらい使っているかの割合を出す
  const todayRate =
    totalDayPriceSubtract700 > 0 && Number(dayBudget) > 0
      ? Math.min(
          100,
          Math.floor(
            (Number(totalDayPriceSubtract700) / Number(dayBudget)) * 100,
          ),
        )
      : 0;
  // console.log(todayRate);

  //今月どれくらい使っているかの割合を出す
  const monthRate =
    totalMonthPriceSubtract700 > 0 && Number(monthBudget) > 0
      ? Math.min(
          100,
          Math.floor(
            (Number(totalMonthPriceSubtract700) / Number(monthBudget)) * 100,
          ),
        )
      : 0;
  // console.log(monthRate);

  // 👇割合を色で表示、警告みたいな。ここは文字に対して
  //80%以上で黄色、100%以上で赤色になるように関数作成
  const textColor = (progress) => {
    if (progress >= 100) return "error"; //erororで赤色
    if (progress >= 80) return "warning"; //warningで黄色系
    return "textPrimary"; //textPrimaryで黒
  };
  //👆ここまで

  // 👇割合を色で表示、警告みたいな。こっちはプログレスバーに対して
  // ↑textPrimaryの条件の時にグラフが表示されない。プログレスバーにはtextPrimaryが使えないっぽい
  //80%以上で黄色、100%以上で赤色になるように関数作成
  const progressColor = (progress) => {
    if (progress >= 100) return "error"; //erororで赤色
    if (progress >= 80) return "warning"; //warningで黄色系
    return "inherit"; //プログレスバーにはblackがないので親の継承を引き継ぐinheritを使う
  };
  //👆ここまで

  //DBに新規登録 ok?
  const handleAdd = async (id) => {
    //今日の日付取得はおk
    const now = new Date();
    const today = now.toLocaleDateString("sv-SE");
    // console.log(today);
    try {
      const res = await fetch(`/api`, {
        //fecthしたレスポンスが返ってくる(server.jsからかえってきたもの)
        // req
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          eat_date: today,
          category: category,
          store_name: store,
          food_name: food,
          price: Number(price),
          kcal: Number(kcal),
          //req
        }),
      });
      if (res.ok) {
        const newMealData = await res.json();
        // console.log(newMealData);
        //mealsは今の状況では空なのでそこに入れる処理を書く
        setMeal([...meals, newMealData]);
        setCategory("");
        setStore("");
        setFood("");
        setPrice("");
        setKcal("");
      }
    } catch (err) {
      console.error("error");
    }
  };
  return (
    <div>
      <h1>🍽️ WEWORK MEAL LOG</h1>
      <Divider textAlign="left">Setting</Divider>
      <SettingForm
        dayBudget={dayBudget}
        setDayBudget={setDayBudget}
        subjectDay={subjectDay}
        setSubjectDay={setSubjectDay}
        monthBudget={monthBudget}
      />
      <Divider textAlign="left">SUMMARY</Divider>
      <BudgetAlert todayRate={todayRate} monthRate={monthRate} />
      <MealSummary
        totalDayPriceSubtract700={totalDayPriceSubtract700}
        totalDayPrice={totalDayPrice}
        totalMonthPriceSubtract700={totalMonthPriceSubtract700}
        totalMonthPrice={totalMonthPrice}
        month700={month700}
        aveKcal={aveKcal}
        monthlyBalance={monthlyBalance}
        remainingDays={remainingDays}
        dailyAmount={dailyAmount}
        todayRate={todayRate}
        monthRate={monthRate}
        monthAndDay={monthAndDay}
        onlyMonth={onlyMonth}
        textColor={textColor}
      />
      {/* 区切り線 */}
      <Divider textAlign="left">Meal Addition Form</Divider>
      <MealForm
        date={date}
        setDate={setDate}
        category={category}
        setCategory={setCategory}
        store={store}
        setStore={setStore}
        food={food}
        setFood={setFood}
        price={price}
        setPrice={setPrice}
        kcal={kcal}
        setKcal={setKcal}
        handleAdd={handleAdd}
      />
      <Divider textAlign="left">Progress</Divider>
      <MealGraph
        monthAndDay={monthAndDay}
        onlyMonth={onlyMonth}
        todayRate={todayRate}
        monthRate={monthRate}
        totalDayPriceSubtract700={totalDayPriceSubtract700}
        totalMonthPriceSubtract700={totalMonthPriceSubtract700}
        dayBudget={dayBudget}
        monthBudget={monthBudget}
        textColor={textColor}
        progressColor={progressColor}
      />
      <Divider textAlign="left">Today’s food log</Divider>
      <MealList
        today={today}
        todayLists={todayLists}
        formatData={formatData}
        handleDelete={handleDelete}
      />
    </div>
  );
}

export default App;
