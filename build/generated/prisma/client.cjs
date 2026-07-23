var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/generated/prisma/client.ts
var client_exports = {};
__export(client_exports, {
  $Enums: () => enums_exports,
  Prisma: () => prismaNamespace_exports,
  PrismaClient: () => PrismaClient
});
module.exports = __toCommonJS(client_exports);
var path = __toESM(require("path"), 1);
var import_node_url = require("url");

// src/generated/prisma/internal/class.ts
var runtime = __toESM(require("@prisma/client/runtime/client"), 1);
var config = {
  "previewFeatures": [],
  "clientVersion": "7.8.0",
  "engineVersion": "3c6e192761c0362d496ed980de936e2f3cebcd3a",
  "activeProvider": "sqlite",
  "inlineSchema": '// This is your Prisma schema file,\n// learn more about it in the docs: https://pris.ly/d/prisma-schema\n\n// Get a free hosted Postgres database in seconds: `npx create-db`\n\ngenerator client {\n  provider = "prisma-client"\n  output   = "../src/generated/prisma"\n}\n\ndatasource db {\n  provider = "sqlite"\n}\n\nmodel User {\n  id       String @id @default(cuid())\n  name     String\n  email    String @unique\n  password String\n  meals    Meal[] // Um usu\xE1rio pode ter v\xE1rias refei\xE7\xF5es (1 para N)\n}\n\nmodel Meal {\n  id          String   @id @default(cuid())\n  userId      String\n  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade) // Define a rela\xE7\xE3o\n  name        String\n  description String\n  date        DateTime\n  isDiet      Boolean\n}\n',
  "runtimeDataModel": {
    "models": {},
    "enums": {},
    "types": {}
  },
  "parameterizationSchema": {
    "strings": [],
    "graph": ""
  }
};
config.runtimeDataModel = JSON.parse('{"models":{"User":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"email","kind":"scalar","type":"String"},{"name":"password","kind":"scalar","type":"String"},{"name":"meals","kind":"object","type":"Meal","relationName":"MealToUser"}],"dbName":null},"Meal":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"user","kind":"object","type":"User","relationName":"MealToUser"},{"name":"name","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"date","kind":"scalar","type":"DateTime"},{"name":"isDiet","kind":"scalar","type":"Boolean"}],"dbName":null}},"enums":{},"types":{}}');
config.parameterizationSchema = {
  strings: JSON.parse('["where","orderBy","cursor","user","meals","_count","User.findUnique","User.findUniqueOrThrow","User.findFirst","User.findFirstOrThrow","User.findMany","data","User.createOne","User.createMany","User.createManyAndReturn","User.updateOne","User.updateMany","User.updateManyAndReturn","create","update","User.upsertOne","User.deleteOne","User.deleteMany","having","_min","_max","User.groupBy","User.aggregate","Meal.findUnique","Meal.findUniqueOrThrow","Meal.findFirst","Meal.findFirstOrThrow","Meal.findMany","Meal.createOne","Meal.createMany","Meal.createManyAndReturn","Meal.updateOne","Meal.updateMany","Meal.updateManyAndReturn","Meal.upsertOne","Meal.deleteOne","Meal.deleteMany","Meal.groupBy","Meal.aggregate","AND","OR","NOT","id","userId","name","description","date","isDiet","equals","not","in","notIn","lt","lte","gt","gte","contains","startsWith","endsWith","email","password","every","some","none","is","isNot","connectOrCreate","upsert","createMany","set","disconnect","delete","connect","updateMany","deleteMany"]'),
  graph: "aBIgCAQAAEMAICwAAEEAMC0AAAkAEC4AAEEAMC8BAAAAATEBAEIAIUABAAAAAUEBAEIAIQEAAAABACAKAwAARwAgLAAARAAwLQAAAwAQLgAARAAwLwEAQgAhMAEAQgAhMQEAQgAhMgEAQgAhM0AARQAhNCAARgAhAQMAAGIAIAoDAABHACAsAABEADAtAAADABAuAABEADAvAQAAAAEwAQBCACExAQBCACEyAQBCACEzQABFACE0IABGACEDAAAAAwAgAQAABAAwAgAABQAgAQAAAAMAIAEAAAABACAIBAAAQwAgLAAAQQAwLQAACQAQLgAAQQAwLwEAQgAhMQEAQgAhQAEAQgAhQQEAQgAhAQQAAGEAIAMAAAAJACABAAAKADACAAABACADAAAACQAgAQAACgAwAgAAAQAgAwAAAAkAIAEAAAoAMAIAAAEAIAUEAABgACAvAQAAAAExAQAAAAFAAQAAAAFBAQAAAAEBCwAADgAgBC8BAAAAATEBAAAAAUABAAAAAUEBAAAAAQELAAAQADABCwAAEAAwBQQAAFMAIC8BAEsAITEBAEsAIUABAEsAIUEBAEsAIQIAAAABACALAAATACAELwEASwAhMQEASwAhQAEASwAhQQEASwAhAgAAAAkAIAsAABUAIAIAAAAJACALAAAVACADAAAAAQAgEgAADgAgEwAAEwAgAQAAAAEAIAEAAAAJACADBQAAUAAgGAAAUgAgGQAAUQAgBywAAEAAMC0AABwAEC4AAEAAMC8BADYAITEBADYAIUABADYAIUEBADYAIQMAAAAJACABAAAbADAXAAAcACADAAAACQAgAQAACgAwAgAAAQAgAQAAAAUAIAEAAAAFACADAAAAAwAgAQAABAAwAgAABQAgAwAAAAMAIAEAAAQAMAIAAAUAIAMAAAADACABAAAEADACAAAFACAHAwAATwAgLwEAAAABMAEAAAABMQEAAAABMgEAAAABM0AAAAABNCAAAAABAQsAACQAIAYvAQAAAAEwAQAAAAExAQAAAAEyAQAAAAEzQAAAAAE0IAAAAAEBCwAAJgAwAQsAACYAMAcDAABOACAvAQBLACEwAQBLACExAQBLACEyAQBLACEzQABMACE0IABNACECAAAABQAgCwAAKQAgBi8BAEsAITABAEsAITEBAEsAITIBAEsAITNAAEwAITQgAE0AIQIAAAADACALAAArACACAAAAAwAgCwAAKwAgAwAAAAUAIBIAACQAIBMAACkAIAEAAAAFACABAAAAAwAgAwUAAEgAIBgAAEoAIBkAAEkAIAksAAA1ADAtAAAyABAuAAA1ADAvAQA2ACEwAQA2ACExAQA2ACEyAQA2ACEzQAA3ACE0IAA4ACEDAAAAAwAgAQAAMQAwFwAAMgAgAwAAAAMAIAEAAAQAMAIAAAUAIAksAAA1ADAtAAAyABAuAAA1ADAvAQA2ACEwAQA2ACExAQA2ACEyAQA2ACEzQAA3ACE0IAA4ACEOBQAAOgAgGAAAPwAgGQAAPwAgNQEAAAABNgEAPgAhNwEAAAAEOAEAAAAEOQEAAAABOgEAAAABOwEAAAABPAEAAAABPQEAAAABPgEAAAABPwEAAAABCwUAADoAIBgAAD0AIBkAAD0AIDVAAAAAATZAADwAITdAAAAABDhAAAAABDlAAAAAATpAAAAAATtAAAAAATxAAAAAAQUFAAA6ACAYAAA7ACAZAAA7ACA1IAAAAAE2IAA5ACEFBQAAOgAgGAAAOwAgGQAAOwAgNSAAAAABNiAAOQAhCDUCAAAAATYCADoAITcCAAAABDgCAAAABDkCAAAAAToCAAAAATsCAAAAATwCAAAAAQI1IAAAAAE2IAA7ACELBQAAOgAgGAAAPQAgGQAAPQAgNUAAAAABNkAAPAAhN0AAAAAEOEAAAAAEOUAAAAABOkAAAAABO0AAAAABPEAAAAABCDVAAAAAATZAAD0AITdAAAAABDhAAAAABDlAAAAAATpAAAAAATtAAAAAATxAAAAAAQ4FAAA6ACAYAAA_ACAZAAA_ACA1AQAAAAE2AQA-ACE3AQAAAAQ4AQAAAAQ5AQAAAAE6AQAAAAE7AQAAAAE8AQAAAAE9AQAAAAE-AQAAAAE_AQAAAAELNQEAAAABNgEAPwAhNwEAAAAEOAEAAAAEOQEAAAABOgEAAAABOwEAAAABPAEAAAABPQEAAAABPgEAAAABPwEAAAABBywAAEAAMC0AABwAEC4AAEAAMC8BADYAITEBADYAIUABADYAIUEBADYAIQgEAABDACAsAABBADAtAAAJABAuAABBADAvAQBCACExAQBCACFAAQBCACFBAQBCACELNQEAAAABNgEAPwAhNwEAAAAEOAEAAAAEOQEAAAABOgEAAAABOwEAAAABPAEAAAABPQEAAAABPgEAAAABPwEAAAABA0IAAAMAIEMAAAMAIEQAAAMAIAoDAABHACAsAABEADAtAAADABAuAABEADAvAQBCACEwAQBCACExAQBCACEyAQBCACEzQABFACE0IABGACEINUAAAAABNkAAPQAhN0AAAAAEOEAAAAAEOUAAAAABOkAAAAABO0AAAAABPEAAAAABAjUgAAAAATYgADsAIQoEAABDACAsAABBADAtAAAJABAuAABBADAvAQBCACExAQBCACFAAQBCACFBAQBCACFFAAAJACBGAAAJACAAAAABSgEAAAABAUpAAAAAAQFKIAAAAAEFEgAAZAAgEwAAZwAgRwAAZQAgSAAAZgAgTQAAAQAgAxIAAGQAIEcAAGUAIE0AAAEAIAAAAAsSAABUADATAABZADBHAABVADBIAABWADBJAABXACBKAABYADBLAABYADBMAABYADBNAABYADBOAABaADBPAABbADAFLwEAAAABMQEAAAABMgEAAAABM0AAAAABNCAAAAABAgAAAAUAIBIAAF8AIAMAAAAFACASAABfACATAABeACABCwAAYwAwCgMAAEcAICwAAEQAMC0AAAMAEC4AAEQAMC8BAAAAATABAEIAITEBAEIAITIBAEIAITNAAEUAITQgAEYAIQIAAAAFACALAABeACACAAAAXAAgCwAAXQAgCSwAAFsAMC0AAFwAEC4AAFsAMC8BAEIAITABAEIAITEBAEIAITIBAEIAITNAAEUAITQgAEYAIQksAABbADAtAABcABAuAABbADAvAQBCACEwAQBCACExAQBCACEyAQBCACEzQABFACE0IABGACEFLwEASwAhMQEASwAhMgEASwAhM0AATAAhNCAATQAhBS8BAEsAITEBAEsAITIBAEsAITNAAEwAITQgAE0AIQUvAQAAAAExAQAAAAEyAQAAAAEzQAAAAAE0IAAAAAEEEgAAVAAwRwAAVQAwSQAAVwAgTQAAWAAwAAEEAABhACAFLwEAAAABMQEAAAABMgEAAAABM0AAAAABNCAAAAABBC8BAAAAATEBAAAAAUABAAAAAUEBAAAAAQIAAAABACASAABkACADAAAACQAgEgAAZAAgEwAAaAAgBgAAAAkAIAsAAGgAIC8BAEsAITEBAEsAIUABAEsAIUEBAEsAIQQvAQBLACExAQBLACFAAQBLACFBAQBLACECBAYCBQADAQMAAQEEBwAAAAADBQAIGAAJGQAKAAAAAwUACBgACRkACgEDAAEBAwABAwUADxgAEBkAEQAAAAMFAA8YABAZABEGAgEHCAEICwEJDAEKDQEMDwENEQQOEgUPFAEQFgQRFwYUGAEVGQEWGgQaHQcbHgscHwIdIAIeIQIfIgIgIwIhJQIiJwQjKAwkKgIlLAQmLQ0nLgIoLwIpMAQqMw4rNBI"
};
async function decodeBase64AsWasm(wasmBase64) {
  const { Buffer: Buffer2 } = await import("buffer");
  const wasmArray = Buffer2.from(wasmBase64, "base64");
  return new WebAssembly.Module(wasmArray);
}
config.compilerWasm = {
  getRuntime: async () => await import("@prisma/client/runtime/query_compiler_fast_bg.sqlite.mjs"),
  getQueryCompilerWasmModule: async () => {
    const { wasm } = await import("@prisma/client/runtime/query_compiler_fast_bg.sqlite.wasm-base64.mjs");
    return await decodeBase64AsWasm(wasm);
  },
  importName: "./query_compiler_fast_bg.js"
};
function getPrismaClientClass() {
  return runtime.getPrismaClient(config);
}

// src/generated/prisma/internal/prismaNamespace.ts
var prismaNamespace_exports = {};
__export(prismaNamespace_exports, {
  AnyNull: () => AnyNull2,
  DbNull: () => DbNull2,
  Decimal: () => Decimal2,
  JsonNull: () => JsonNull2,
  MealScalarFieldEnum: () => MealScalarFieldEnum,
  ModelName: () => ModelName,
  NullTypes: () => NullTypes2,
  PrismaClientInitializationError: () => PrismaClientInitializationError2,
  PrismaClientKnownRequestError: () => PrismaClientKnownRequestError2,
  PrismaClientRustPanicError: () => PrismaClientRustPanicError2,
  PrismaClientUnknownRequestError: () => PrismaClientUnknownRequestError2,
  PrismaClientValidationError: () => PrismaClientValidationError2,
  SortOrder: () => SortOrder,
  Sql: () => Sql2,
  TransactionIsolationLevel: () => TransactionIsolationLevel,
  UserScalarFieldEnum: () => UserScalarFieldEnum,
  defineExtension: () => defineExtension,
  empty: () => empty2,
  getExtensionContext: () => getExtensionContext,
  join: () => join2,
  prismaVersion: () => prismaVersion,
  raw: () => raw2,
  sql: () => sql
});
var runtime2 = __toESM(require("@prisma/client/runtime/client"), 1);
var PrismaClientKnownRequestError2 = runtime2.PrismaClientKnownRequestError;
var PrismaClientUnknownRequestError2 = runtime2.PrismaClientUnknownRequestError;
var PrismaClientRustPanicError2 = runtime2.PrismaClientRustPanicError;
var PrismaClientInitializationError2 = runtime2.PrismaClientInitializationError;
var PrismaClientValidationError2 = runtime2.PrismaClientValidationError;
var sql = runtime2.sqltag;
var empty2 = runtime2.empty;
var join2 = runtime2.join;
var raw2 = runtime2.raw;
var Sql2 = runtime2.Sql;
var Decimal2 = runtime2.Decimal;
var getExtensionContext = runtime2.Extensions.getExtensionContext;
var prismaVersion = {
  client: "7.8.0",
  engine: "3c6e192761c0362d496ed980de936e2f3cebcd3a"
};
var NullTypes2 = {
  DbNull: runtime2.NullTypes.DbNull,
  JsonNull: runtime2.NullTypes.JsonNull,
  AnyNull: runtime2.NullTypes.AnyNull
};
var DbNull2 = runtime2.DbNull;
var JsonNull2 = runtime2.JsonNull;
var AnyNull2 = runtime2.AnyNull;
var ModelName = {
  User: "User",
  Meal: "Meal"
};
var TransactionIsolationLevel = runtime2.makeStrictEnum({
  Serializable: "Serializable"
});
var UserScalarFieldEnum = {
  id: "id",
  name: "name",
  email: "email",
  password: "password"
};
var MealScalarFieldEnum = {
  id: "id",
  userId: "userId",
  name: "name",
  description: "description",
  date: "date",
  isDiet: "isDiet"
};
var SortOrder = {
  asc: "asc",
  desc: "desc"
};
var defineExtension = runtime2.Extensions.defineExtension;

// src/generated/prisma/enums.ts
var enums_exports = {};

// src/generated/prisma/client.ts
var import_meta = {};
globalThis["__dirname"] = path.dirname((0, import_node_url.fileURLToPath)(import_meta.url));
var PrismaClient = getPrismaClientClass();
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  $Enums,
  Prisma,
  PrismaClient
});
