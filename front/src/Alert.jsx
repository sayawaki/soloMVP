import { Alert, Stack } from "@mui/material"; //muiddでalertとstackのコンポーネントをインポート

export function BudgetAlert({ todayRate, monthRate }) {
  //App.jsxから渡されている（props）
  return (
    <>
      {/* サイトそのままコピー */}
      <Stack sx={{ width: "100%" }} spacing={2}>
        {/* 今日の予算の割合が100以上だったらこの文を表示 */}
        {todayRate >= 100 ? (
          <Alert severity="error">1日の支払い金額が予算を超過しました</Alert>
        ) : //100以上じゃなくて80以上だったらこの文を表示。三項演算子のネスト？
        todayRate >= 80 ? (
          <Alert severity="warning">
            1日の支払い金額が予算の80%を超えました
          </Alert>
        ) : //上記の条件じゃない場合は何も表示しないからnull。最初書いてなかったらエラー出た
        null}
        {monthRate >= 100 ? (
          <Alert severity="error">今月の支払い金額が予算を超過しました</Alert>
        ) : monthRate >= 80 ? (
          <Alert severity="warning">
            今月の支払い金額が予算の80%を超えました
          </Alert>
        ) : null}
      </Stack>
    </>
  );
}
