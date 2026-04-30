const Redis = require("ioredis");

let redis;

if (process.env.REDIS_URL) {
  redis = new Redis(process.env.REDIS_URL, { tls: {} });
} else if (process.env.NODE_ENV === 'production') {
  // Mock Redis in production if no URL is provided (prevents crashes on Vercel)
  console.log("Mocking Redis (No REDIS_URL provided in production)");
  redis = {
    get: async () => null,
    set: async () => 'OK',
    del: async () => 1,
    quit: async () => 'OK',
  };
} else {
  redis = new Redis({ host: "127.0.0.1", port: 6379 });
}

module.exports = redis;