if (process.env.NODE_ENV !== "production") {
    await import("dotenv/config");
}

import { app } from "./app";

app.listen(5000);
