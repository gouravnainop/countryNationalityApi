import { Router } from "express";
import countryNationalityRouter from "./countryNationalityRoute";

const appRouter = Router();

const appRoutes = [
  { path: "/", router: countryNationalityRouter },
];

appRoutes.forEach((route) => {
  appRouter.use(route.path, route.router);
});

export default appRouter;
