import path from "path";

export default ({ env }) => ({
  connection: {
    client: env("DATABASE_CLIENT", "sqlite"),
    connection:
      env("DATABASE_CLIENT") === "postgres"
        ? {
            connectionString: env("DATABASE_URL"),
            ssl: env.bool("DATABASE_SSL", true) && {
              rejectUnauthorized: false,
            },
          }
        : {
            filename: path.join(
              __dirname,
              "..",
              "..",
              env("DATABASE_FILENAME", ".tmp/data.db")
            ),
          },
    useNullAsDefault: env("DATABASE_CLIENT") === "sqlite",
  },
});
