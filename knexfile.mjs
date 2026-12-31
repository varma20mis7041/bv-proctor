const connection = process.env.DATABASE_URL;
if (!connection) throw new Error("DATABASE_URL is required.");

export default {
  client: "pg",
  connection,
  migrations: { directory: "./db/migrations" },
};
