import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import env from "./config/env.js";
import routes from "./routes/index.js";
import notFound from "./middlewares/notFound.js";
import errorHandler from "./middlewares/errorHandler";

const app = express();

// middlewares
app.use(helmet());
app.use(cors({ origin: env.clientUrl, credentials: true })); // only the React client may call the API
app.use(express.json());
if(env.nodeEnv !== "test") app.use(morgan("dev")); // logs every request in dev

app.use(env.apiPrefix, routes);
app.use(notFound);
app.use(errorHandler);

export default app;
