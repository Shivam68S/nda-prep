import { Router } from "express";
import { body } from "express-validator";
import * as ctrl from "../controllers/authController.js";
import { authenticate } from "../middleware/authenticate.js";
import { authLimiter, refreshLimiter } from "../middleware/rateLimiters.js";

const router = Router();

const mobileRule = body("mobile")
  .isString()
  .matches(/^[0-9]{10}$/)
  .withMessage("Please enter a valid 10-digit mobile number.");

const strongPasswordRule = body("password")
  .isString()
  .isLength({ min: 8 })
  .withMessage("Password must be at least 8 characters.")
  .matches(/[A-Za-z]/)
  .withMessage("Password must include a letter.")
  .matches(/[0-9]/)
  .withMessage("Password must include a number.");

router.post(
  "/signup",
  authLimiter,
  body("name").isString().trim().notEmpty().withMessage("Please enter your name.").isLength({ max: 100 }),
  mobileRule,
  strongPasswordRule,
  ctrl.signup
);

router.post(
  "/login",
  authLimiter,
  mobileRule,
  body("password").isString().notEmpty().withMessage("Please enter your password."),
  ctrl.login
);

router.post("/google", authLimiter, ctrl.googleAuth);
router.post("/refresh", refreshLimiter, ctrl.refresh);
router.post("/logout", ctrl.logout);
router.get("/me", authenticate, ctrl.me);

export default router;
