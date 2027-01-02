import { cleanEnv, port, str, url } from "envalid";

export default cleanEnv(process.env, {
    PORT: port({ default: 5000 }),
    NODE_ENV: str({
        choices: ["development", "production", "test"],
        default: "development",
    }),
    DATABASE_URL: url(),
});
