import { Router } from "express";
import { get_db } from "../../../shared/db";
import { KnexTodoRepository } from "../repositories/knex_todo_repository";
import { TodoService } from "../services/todo_service";
import { TodoController } from "../controllers/todo_controller";

export function create_todo_router(): Router {
  const router = Router();

  const repository = new KnexTodoRepository(get_db());
  const service = new TodoService(repository);
  const controller = new TodoController(service);

  router.get("/", controller.get_all);
  router.get("/:id", controller.get_by_id);
  router.post("/", controller.create);
  router.put("/:id", controller.update);
  router.delete("/:id", controller.delete);

  return router;
}
