import "./App.css";
import { useEffect, useState } from "react";
import { MealForm } from "./Form";
import { SettingForm } from "./Setting";
import { MealList } from "./List";
import { MealSummary } from "./Summary";
import { MealGraph } from "./Graph";
import { MealHeader } from "./Header";
import { BudgetAlert } from "./Alert";
import Divider from "@mui/material/Divider";

function App() {
  const [meals, setMeal] = useState([]);
  // console.log(meals);
  const [category, setCategory] = useState("");
  const [store, setStore] = useState("");
  const [food, setFood] = useState("");
  const [price, setPrice] = useState("");
  const [kcal, setKcal] = useState("");

  //👇月の切り替えをしたい👇　どうやるの😭
  // 初期値は開いたとき（今日の日付）
  // const [targetMonth, setTargetMonth] = useState(() => {
  //   return new Date().toLocaleDateString("sv-SE").slice(0, 7);
  // });

  //👇更新しても消えないようにしたい👇サイトコピペ
  // 🤍1日の予算上限
  const [dayBudget, setDayBudget] = useState(() => {
    return JSON.parse(localStorage.getItem("dayBudget") ?? '""');
  });

  //🤍対象の日数(出勤日)
  const [subjectDay, setSubjectDay] = useState(() => {
    return JSON.parse(localStorage.getItem("subjectDay") ?? 20);
  });
  // ??は左が空なら右の値を返しますよ
  //JSON.parseはJSON形式をJS形式に直す

  //データをローカルストレージに保存
  useEffect(() => {
    localStorage.setItem("dayBudget", JSON.stringify(dayBudget));
  }, [dayBudget]);

  useEffect(() => {
    localStorage.setItem("subjectDay", JSON.stringify(subjectDay));
  }, [subjectDay]);
  //JSON.stringifyはJS形式をJSON形式に直す
  //JSON.parseとJSON.stringifyはペア
  // 第二引数の変数が変わるたびに、この処理が動く

  // 👇データの読み込みGET👇 スプリントexpress-dig
  useEffect(() => {
    //useEffectを使うのは画面表示時に一回だけ実施したいから
    async function loadDatabase() {
      try {
        // 👇サーバーのmeals受け取り
        const res = await fetch("/api");
        // クライアントからサーバーにデータが欲しいですよーと言うのをリクエストしてその回答が来るのをawaitで待っている。
        if (res.ok) {
          const allMealData = await res.json();
          // 👆サーバーのmeals受け取り
          // OKだったらサーバーからくるものはJSON形式なのでJSで使えるものに変換している
          setMeal(allMealData);
        } // サーバーからのデータをuseStateの関数に渡している→mealsにも入った
      } catch (err) {
        console.error(err);
      }
    }
    loadDatabase();
    // ここで実行している
  }, []);
  //第二引数に[]を渡しているのは初回マウント時（描画時）のみ実行して欲しいから

  //👇日付をyyyy/mm/dd形式にする(DBの日付と誤差があるのは一旦無視)👇
  const formatData = (eat_date) => {
    return new Date(eat_date).toLocaleDateString("ja-jp", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  };

  // 👇今月の予算上限👇
  const monthBudget = Number(dayBudget) * Number(subjectDay);

  // 👇今日の計算たち👇
  //🤍今日の分だけを絞り込み（リストと今日の自己負担額、合計カロリーに使用）➡️DBからwhereで条件絞って持ってきた方が良かったのかな？
  const now = new Date(); //現在日時 表示形式:Sun Dec 20 2026 14:43:55 GMT+0900 (日本標準時)
  // console.log(now);
  const today = formatData(now); //上で作った関数を使用してyyyy/mm/dd形式にしている
  // console.log(today);
  const todayLists = meals.filter(
    (list) => formatData(list.eat_date) === today,
  ); //[{}, {}, {}]
  // mealsにはDBから持ってきたデータが入っているので、eat_dateをyyyy/mm/dd形式に直したものと今日の日付が一致するものだけを取得して変数に置く
  // console.log(todayLists);

  // 🤍1日分の合計金額の計算（支払い総額）
  const totalDayPrice = todayLists.reduce(
    (acc, cur) => acc + Number(cur.price),
    0,
  );
  // ↑で作ったtodayListsには今日のものだけが入っているのでreduceで累計計算
  // console.log(totalDayPrice);

  // 🤍1日分の合計金額から700円の控除をした後の計算(yy/mmの自己負担額)
  const totalDayPriceSubtract700 = totalDayPrice - 700;
  // console.log(totalDayPriceSubtract700);

  // 🤍1日分の合計カロリーの計算
  const totalDayKcal = todayLists.reduce(
    (acc, cur) => acc + Number(cur.kcal),
    0,
  );
  // console.log(totalDayKcal);

  // 👇今月の計算たち👇
  //🤍今月の分だけを絞り込み（今月の自己負担額と今月の平均カロリー）
  const thisMonth = today.slice(0, 7); //yyyy/mm
  // console.log(thisMonth);
  const monthLists = meals.filter(
    (list) => formatData(list.eat_date).slice(0, 7) === thisMonth,
  ); //[{}, {}, {}]
  // console.log(monthLists);

  // 🤍出社日数の計算(今日まで何日出社しているか)
  const officeDay = new Set(monthLists.map((list) => formatData(list.eat_date)))
    .size;
  // new Setは重複なしの値を持ってくる
  // .sizeは要素数を返す
  // console.log(officeDay);

  // 🤍1ヶ月分の合計金額の計算
  const totalMonthPrice = monthLists.reduce(
    (acc, cur) => acc + Number(cur.price),
    0,
  );
  // console.log(totalDayPrice);

  // 🤍1ヶ月分の合計控除額の計算
  const month700 = 700 * officeDay;
  // console.log(month700);

  // 🤍1月分の合計金額から700円*出社日数の控除をした後の計算(yy月の自己負担額)
  const totalMonthPriceSubtract700 = totalMonthPrice - 700 * officeDay;
  // console.log(totalMonthPriceSubtract700);

  //🤍1月分の平均カロリーの計算
  const aveKcal = Math.floor(
    monthLists.reduce((acc, cur) => acc + Number(cur.kcal), 0) /
      monthLists.length,
  );
  // console.log(aveKcal);

  //🤍月間残高(今月の予算上限-今月の自己負担額)
  const monthlyBalance = monthBudget - totalMonthPriceSubtract700;
  // console.log(monthlyBalance);

  //🤍今月あと何日あるかの計算(対象日数-今日までの出社日数)
  const remainingDays = subjectDay - officeDay;
  // console.log(remainingDays);

  //🤍残り日数で日当たり何円使えるかの計算(月間残高/残り日数)
  const dailyAmount = Math.floor(monthlyBalance / remainingDays);
  // console.log(dailyAmount);

  // 👇日付の表示形式作成👇
  //🤍⚪︎月⚪︎日形式
  const monthAndDay = today.slice(5, 10);

  //🤍⚪︎月形式
  const onlyMonth = today.slice(5, 7);

  // 👇割合の計算
  //🤍今日どれくらい使っているかの割合を出す
  const todayRate =
    totalDayPriceSubtract700 > 0 && Number(dayBudget) > 0
      ? Math.min(
          100,
          Math.floor(
            (Number(totalDayPriceSubtract700) / Number(dayBudget)) * 100,
          ),
        )
      : 0;
  // Math.minで上限100にしている
  // console.log(todayRate);

  //🤍今月どれくらい使っているかの割合を出す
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

  // 👇割合によって色を表示
  //🤍80%以上で黄色、100%以上で赤色になるように関数作成。文字ver
  const textColor = (progress) => {
    if (progress >= 100) return "error"; //erororで赤色
    if (progress >= 80) return "warning"; //warningで黄色系
    return "textPrimary"; //textPrimaryで黒
  };

  //🤍80%以上で黄色、100%以上で赤色になるように関数作成。バーver
  // ↑textPrimaryの条件の時にグラフが表示されない。プログレスバーにはtextPrimaryが使えないっぽい
  const progressColor = (progress) => {
    if (progress >= 100) return "error"; //erororで赤色
    if (progress >= 80) return "warning"; //warningで黄色系
    return "inherit"; //プログレスバーにはblackがないので親の継承を引き継ぐinheritを使う
  };

  //👇新規登録POST👇
  async function handleAdd(id) {
    //今日の日付取得はおk
    const now = new Date();
    const today = now.toLocaleDateString("sv-SE");
    // sv-SEスウェーデンが日本と同じ表示形式？時間らしいので使った
    // console.log(today);
    try {
      const res = await fetch(`/api`, {
        //クライアントからサーバーに新規登録の要請を送って登録してくれるのをawaitで待っている
        // ↓雛形？スプリント参考
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          eat_date: today,
          // eat_dateは入力画面を作成していないので、todayで自動取得した日付を送っている
          category: category,
          store_name: store,
          food_name: food,
          price: Number(price),
          kcal: Number(kcal),
        }),
      });
      if (res.ok) {
        // もし新規登録に成功したら
        // .jsonでサーバーからのデータ（JSON形式）をJSで使える形に直している
        const newMealData = await res.json();
        // console.log(newMealData);
        //mealsは今の状況では空なのでそこに入れる処理を書く
        // ...スプレッド構文で元の物をコピーして、,の後に新しく入れたい物を書く。
        setMeal([...meals, newMealData]);
        // 新規登録したら入力フォームがからの状態になるようにする
        setCategory("");
        setStore("");
        setFood("");
        setPrice("");
        setKcal("");
      }
    } catch (err) {
      console.error(err);
    }
  }

  //👇削除DELETE👇
  async function handleDelete(id) {
    const result = window.confirm("本当に削除しますか？");
    //ダイアログ表示される
    if (!result) return;
    try {
      const res = await fetch(`/api/${id}`, { method: "DELETE" });
      //クライアントからサーバーに削除の要請を送って削除してくれるのをawaitで待っている
      // 消したい記録のidをつけて送っている
      if (res.ok) {
        // もし削除に成功したなら
        setMeal(meals.filter((m) => m.id !== id));
        // setMeal(全食事データの配列)から、今回削除したidと一致しないものだけを残して新しい配列を作っている
      }
    } catch (err) {
      console.error(err);
      // console.errorの方がエラーがわかりやすいらしい
    }
  }

  return (
    <div>
      <MealHeader today={today} />
      <Divider textAlign="left" sx={{ m: 2 }}>
        SETTINGS
      </Divider>
      <SettingForm
        dayBudget={dayBudget}
        setDayBudget={setDayBudget}
        subjectDay={subjectDay}
        setSubjectDay={setSubjectDay}
        monthBudget={monthBudget}
      />
      <Divider textAlign="left" sx={{ m: 2 }}>
        SUMMARY
      </Divider>
      <BudgetAlert todayRate={todayRate} monthRate={monthRate} />
      <MealSummary
        totalDayPriceSubtract700={totalDayPriceSubtract700}
        totalDayPrice={totalDayPrice}
        totalMonthPriceSubtract700={totalMonthPriceSubtract700}
        totalMonthPrice={totalMonthPrice}
        totalDayKcal={totalDayKcal}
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
      <Divider textAlign="left" sx={{ m: 2 }}>
        ADD MEAL
      </Divider>
      <MealForm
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
      <Divider textAlign="left" sx={{ m: 2 }}>
        BUDGET USAGE
      </Divider>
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
      <Divider textAlign="left" sx={{ m: 2 }}>
        HISTORY
      </Divider>
      <MealList
        today={today}
        todayLists={todayLists}
        handleDelete={handleDelete}
      />
    </div>
  );
}

export default App;
