const { NODE_ENV, JWT_SECRET } = process.env;
const developmentSecret = "development-secret-key";

if (
  NODE_ENV === "production" &&
  (!JWT_SECRET?.trim() || JWT_SECRET.trim() === developmentSecret)
) {
  throw new Error("Set a secure JWT_SECRET before starting in production.");
}

module.exports = {
  JWT_SECRET: JWT_SECRET || developmentSecret,
};
