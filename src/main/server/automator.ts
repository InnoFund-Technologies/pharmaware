import { ExpressServer } from ".";

export async function startServer(server: ExpressServer) {
  try {
    await server.initialize();
    await server.start();
    console.log("Server started successfully");
  } catch (error) {
    console.error("Server failed to start:", error);
    throw error;
  }
}

export async function stopServer(server: ExpressServer) {
  try {
    await server.stop();
    console.log("Server stopped successfully");
  } catch (error) {
    console.error("Server failed to stop:", error);
  }
}
