import express, {Application, json, urlencoded} from "express";
import {createServer} from "http";
import cors from "cors";
import helmet from "helmet";
import {registerRoutes} from "./routes";
import {errorHandler} from "./middleware/errorHandler";
import {requestLogger} from "./middleware/requestLogger";

type Server = ReturnType<typeof createServer>;

interface IExpressServer {
  app: Application;
  port: number;
  server: Server;

  initialize(): Promise<IExpressServer>;

  start(): Promise<Server>;

  stop(): Promise<void>;
}

export class ExpressServer implements IExpressServer {
  public app: Application;
  public port: number;
  public server: Server;

  constructor(initialPort = 3000) {
    this.app = express();
    this.port = initialPort;
    this.server = createServer();
    this.server.on("request", this.app);
  }

  private async findAvailablePort(startPort: number): Promise<number> {
    const isPortAvailable = (port: number): Promise<boolean> => {
      return new Promise((resolve) => {
        const testServer = createServer();

        testServer.once("error", () => {
          resolve(false);
        });

        testServer.once("listening", () => {
          testServer.close();
          resolve(true);
        });

        testServer.listen(port);
      });
    };

    let port = startPort;
    while (!(await isPortAvailable(port))) {
      port++;
      if (port > startPort + 100) {
        throw new Error("No available ports found");
      }
    }

    return port;
  }

  public async initialize(): Promise<IExpressServer> {
    try {
      this.port = await this.findAvailablePort(this.port);
      this.setupMiddleware();
      this.setupRoutes();
      this.setupErrorHandling();
      return this;
    } catch (error) {
      console.error("Failed to initialize server:", error);
      throw error;
    }
  }

  private setupMiddleware(): void {
    this.app.use(cors());
    // The VitePress docs rely on inline scripts, which the default policy blocks
    this.app.use("/docs", helmet({contentSecurityPolicy: false}));
    this.app.use(["/api", "/reset-password"], helmet({
      // The API is served over plain HTTP, so it must not ask browsers for HTTPS
      strictTransportSecurity: false,
      contentSecurityPolicy: {directives: {upgradeInsecureRequests: null}},
    }));
    this.app.set("strict routing", true);
    this.app.set("case sensitive routing", true);

    // Body parser middleware
    this.app.use(urlencoded({extended: true}));
    this.app.use(json());
    this.app.use(requestLogger);
  }

  private setupRoutes(): void {
    registerRoutes(this.app);
  }

  private setupErrorHandling(): void {
    this.app.use(errorHandler);
  }

  public async start(): Promise<Server> {
    return new Promise((resolve) => {
      this.server.listen(this.port, () => {
        console.log(`Server running on port ${this.port}`);
        resolve(this.server);
      });
    });
  }

  public async stop(): Promise<void> {
    return new Promise((resolve) => {
      if (this.server.listening) {
        this.server.close(() => resolve());
      } else {
        resolve();
      }
    });
  }
}
