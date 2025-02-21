import { ExpressServer } from ".";
import { startServer } from "./automator";

const expressServer = new ExpressServer();

startServer(expressServer).then();