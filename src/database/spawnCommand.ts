import { exec, ExecException } from 'child_process';

interface RunCommandOptions {
  timeout?: number; // Timeout in milliseconds
  log?: boolean; // Whether to log the command and output
}

interface RunCommandResult {
  stdout: string;
  stderr: string;
  code: number | null;
  signal: string | null;
}

async function spawnCommand(
  command: string,
  options: RunCommandOptions = {}
): Promise<RunCommandResult> {
  return new Promise((resolve, reject) => {
    if (options.log) {
      console.log(`Running command: ${command}`);
    }

    const childProcess = exec(command, (error: ExecException | null, stdout: string, stderr: string) => {
      if (options.log) {
        console.log(`Command output: ${stdout}`);
        if (stderr) {
          console.error(`Command error: ${stderr}`);
        }
      }

      if (error) {
        reject({
          message: `Command failed: ${error.message}`,
          command,
          stdout,
          stderr,
          code: error.code,
          signal: error.signal,
        });
        return;
      }

      resolve({ stdout, stderr, code: 0, signal: null });
    });

    // Add timeout support
    if (options.timeout) {
      setTimeout(() => {
        childProcess.kill(); // Kill the process if it exceeds the timeout
        reject({
          message: `Command timed out after ${options.timeout}ms`,
          command,
        });
      }, options.timeout);
    }
  });
}

export default spawnCommand;