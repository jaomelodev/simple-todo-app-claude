import { Router } from "express";
import { get_db } from "../../../shared/db";
import { KnexUserRepository } from "../repositories/knex_user_repository";
import { UserService } from "../services/user_service";
import { UserController } from "../controllers/user_controller";

export function create_user_router(): Router {
  const router = Router();

  const repository = new KnexUserRepository(get_db());
  const service = new UserService(repository);
  const controller = new UserController(service);

  router.get("/", controller.get_all);
  router.get("/:id", controller.get_by_id);
  router.post("/", controller.create);
  router.put("/:id", controller.update);
  router.delete("/:id", controller.delete);

  return router;
}
