module.exports = {
  apps: [
    {
      name: "jasatugas",
      cwd: "/var/www/jasatugas.mhsut.com",
      script: ".next/standalone/server.js",

      env: {
        NODE_ENV: "production",
        PORT: 3004,
        HOSTNAME: "127.0.0.1",
      },

      instances: 1,
      autorestart: true,
      max_memory_restart: "700M",
      kill_timeout: 10000,
      listen_timeout: 10000,
    },
  ],
};