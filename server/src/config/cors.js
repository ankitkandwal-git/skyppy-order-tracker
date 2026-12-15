// Build the list of allowed frontend origins from environment variables and defaults.
// Filtering out undefined/empty values keeps the list clean when CLIENT_URL is not set.
const allowedOrigins = [
  "http://localhost:5173",
  ...(process.env.CLIENT_URL
    ? process.env.CLIENT_URL.split(",").map((url) => url.trim())
    : []),
].filter(Boolean);

const corsOptions = {
  // Dynamically validate the incoming Origin header against the allowlist.
  origin: (origin, callback) => {
    // Allow requests with no Origin header (e.g. Postman, curl, mobile apps, server-to-server).
    if (!origin) {
      return callback(null, true);
    }

    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    const error = new Error(`CORS policy: Origin ${origin} is not allowed`);
    error.statusCode = 403;
    return callback(error);
  },

  // Allow cookies, authorization headers, and TLS client certificates across origins.
  credentials: true,

  // Explicitly restrict allowed HTTP methods.
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],

  // Explicitly restrict allowed request headers.
  allowedHeaders: ["Content-Type", "Authorization"],
};

export default corsOptions;
