const { spawn } = require('child_process');

const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const children = [];

const run = (name, args, env = {}) => {
  const child = spawn(npm, args, {
    cwd: process.cwd(),
    env: { ...process.env, ...env },
    stdio: 'inherit',
  });

  children.push(child);
  child.on('exit', (code, signal) => {
    if (signal) return;
    if (code && code !== 0) {
      shutdown();
      process.exit(code);
    }
  });

  return child;
};

const shutdown = () => {
  for (const child of children) {
    if (!child.killed) child.kill('SIGTERM');
  }
};

process.on('SIGINT', () => {
  shutdown();
  process.exit(0);
});
process.on('SIGTERM', () => {
  shutdown();
  process.exit(0);
});

run('api', ['run', 'start', '--prefix', 'server'], { PORT: process.env.PORT || '3001' });
run('web', ['run', 'dev', '--prefix', 'client']);
