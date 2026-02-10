export const validateRequest = (body) => {
  const keys = Object.keys(body);

  if (keys.length !== 1) {
    return "Request must contain exactly one key";
  }

  const key = keys[0];

  if (!["fibonacci", "prime", "lcm", "hcf", "AI"].includes(key)) {
    return "Invalid key provided";
  }

  return null;
};
