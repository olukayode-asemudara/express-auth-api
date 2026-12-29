import { errorMiddleware } from "../src/middleware/errorMiddleware.js";
import { jest } from "@jest/globals";

describe("errorMiddleware", () => {
  it("should return 500 when an unexpected error occurs", () => {
    const error = new Error("Something went wrong");

    const req = {};
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    const next = jest.fn();

    errorMiddleware(error, req, res, next);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({
      message: "Something went wrong",
    });
  });
});
