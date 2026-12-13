
import { ZodError } from "zod";

export const validate = (schema) => {
    return (req, res, next) => {
        try {
            schema.parse({
                body: req.body,
                params: req.params,
                query: req.query
            });
            next();
        } catch (err) {
            if (err instanceof ZodError) {
                const formattedErrors = err.issues.map((issue) => ({
                    field: issue.path.join("."),
                    message: issue.message
                }));
                return res.status(400).json({
                    success: false,
                    message: "Validation failed",
                    err: formattedErrors
                });
            }
            next(err);
        }
    };
};