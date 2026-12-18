import dotenv from "dotenv";
// En caso de encontrar paquetes que lo requieran
// yarn add -D setimmediate
// import 'setimmediate';

dotenv.config({
  path: ".env.test",
  quiet: true,
});

jest.mock("./src/helpers/getEnvVariables", () => ({
  getEnvVariables: () => ({ ...process.env }),
}));
