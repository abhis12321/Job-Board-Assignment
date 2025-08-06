export const constants = {
  JWT: {
    TOCKEN_NAME: "job-board-json-web-tocken",
    SECRET_KEY: process.env.JWT_SECRET_KEY ?? "2wedfrty6tgfd",
    TCOKEN_MAX_AGE: 12 * 60 * 60,
  },
};
