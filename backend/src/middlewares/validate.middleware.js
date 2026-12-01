import ApiError from "../utils/ApiError.js";

const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body ?? {});

  if (!result.success) {
    const message = result.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join(", ");
    throw new ApiError(400, message);
  }

  req.body = result.data; // cleaned data: trimmed, lowercased, unknown fields removed
  next();
};

export default validate;