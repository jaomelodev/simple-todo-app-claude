import { Router } from "express";
import { get_db } from "../../../shared/db";
import { KnexUserRepository } from "../../users/repositories/knex_user_repository";
import { AuthService } from "../services/auth_service";
import { AuthController } from "../controllers/auth_controller";
import config from "../../../shared/config";

export function create_auth_router(): Router {
  const router = Router();

  const repository = new KnexUserRepository(get_db());
  const service = new AuthService(repository, config.jwt_secret);
  const controller = new AuthController(service);

  router.post("/register", controller.register);
  router.post("/login", controller.login);

  return router;
}
