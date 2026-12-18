import { Router } from "express";
import * as parentLinkController from "../controllers/parentLink.controller";
import { requireAuth } from "../middleware/auth";
import { requireRole } from "../middleware/role";

const router = Router();

router.use(requireAuth, requireRole("STUDENT"));

router.get("/", parentLinkController.listMyParentLinks);
router.post("/:linkId/onayla", parentLinkController.approveParentLink);
router.delete("/:linkId", parentLinkController.removeParentLink);

export default router;
