const chai = require("chai");
const chaiHttp = require("chai-http");
const { setupServer } = require("../server");

const app = setupServer();
const expect = chai.expect;
chai.use(chaiHttp);

describe("GET /api", () => {
  let request;

  before(() => {
    request = chai.request(app).keepOpen();
  });
  //   keepOpenがサーバーを立ち上げたままにしてくださいねってこと、テスト前に1回
  beforeEach(async () => {
    await knex.migrate
      .forceFreeMigrationsLock()
      //  ロックを外して動くようにしている？
      // ロックが残っているとマイグレーションができないから最初に外す
      // ロック→使用中です
      //   開発環境ならおk、本番はNG
      //   マイグレーションしているよっていう印を外している（実際はしていないから？）
      .then(() => knex.migrate.rollback({ all: true }))
      //   消して
      .then(() => knex.migrate.latest())
      //   最新状態にして
      .then(() => knex.seed.run())
      //   シードのデータのみが入った状態
      .catch(console.error);
  });
  //   👆これがないと前回のテストの結果の影響が残っている🤍データベースの初期化
  // （１８のところがpostのテストをしたときに新しくデータが追加されることになるので、19になって通らなくなる）
  //   テストをするたびに（itのたびに）ここのブロック👆が動く
  after(() => {
    request.close();
  });
  //   開けたままのものをcloseしている、テスト後に1回

  it("should return status 200", async () => {
    const response = await request.get("/api");
    expect(response).to.have.status(200);
  });

  it("全てのデータを返す", async () => {
    const response = await request.get(`/api`);
    expect(response).to.have.status(200);
    expect(response.body).to.have.lengthOf(18);
  });
});

// describe('POST /api/pokemon/', () => {
//   let request;

//   before(() => {
//     request = chai.request(app).keepOpen();
//   });

//   after(() => {
//     request.close();
//   });

//   it('新しいポケモンを追加する', async () => {
//     const newPokemon = {
//       id: '152',
//       name: 'javascript',
//     };
//     const response = await request.post(`/api/pokemon/`).send(newPokemon);
//     expect(response).to.have.status(200);
//     expect(response.body).to.deep.equal(newPokemon);
//     expect(pokeData.pokemon.length).to.deep.equal(152);
//   });
// });

// describe('PATCH /api/pokemon/', () => {
//   let request;

//   before(() => {
//     request = chai.request(app).keepOpen();
//   });

//   after(() => {
//     request.close();
//   });

//   it('ポケモンの情報を変更する（部分更新）:id', async () => {
//     // console.log(pokeData.pokemon);
//     const response = await request
//       .patch(`/api/pokemon/151`)
//       .send({ name: 'javaScript' });
//     expect(response).to.have.status(200);
//     expect(pokeData.pokemon[150].name).to.equal('javaScript');
//   });

//   it('ポケモンの情報を変更する（部分更新）:name', async () => {
//     // console.log(pokeData.pokemon);
//     const response = await request
//       .patch(`/api/pokemon/Charmeleon`)
//       .send({ name: 'Mac' });
//     expect(response).to.have.status(200);
//     expect(pokeData.pokemon[4].name).to.equal('Mac');
//   });
// });

// describe('DELETE /api/pokemon/', () => {
//   let request;

//   before(() => {
//     request = chai.request(app).keepOpen();
//   });

//   after(() => {
//     request.close();
//   });

//   it(`指定されたポケモンを削除`, async () => {
//     const response = await request.delete(`/api/pokemon/1`);
//     expect(response).to.have.status(200);
//   });
// });
