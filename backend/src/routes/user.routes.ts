import { Router } from "express";
import * as userController from "../controllers/user.controller";
import * as parentController from "../controllers/parent.controller";
import { requireAuth } from "../middleware/auth";
import { requireRole } from "../middleware/role";
import { validate } from "../middleware/validate";
import { assignTeacherStudentSchema, revokeTeacherStudentSchema } from "../validators/teacherAssignment.validator";

const router = Router();

router.use(requireAuth);

// Aşama 5: öğretmen kendi sınıfındaki öğrencileri görebilir
router.get("/ogrenciler", requireRole("ADMIN", "TEACHER"), userController.listStudentsByClass);
router.post("/ogretmen-ogrenci-yetkisi", requireRole("ADMIN"), validate(assignTeacherStudentSchema), userController.assignStudentToTeacher);
router.delete("/ogretmen-ogrenci-yetkisi/:teacherId/:studentId", requireRole("ADMIN"), validate(revokeTeacherStudentSchema), userController.revokeStudentFromTeacher);
router.get("/veli-baglantilari/bekleyen", requireRole("STUDENT"), parentController.listPendingParentLinks);
router.post("/veli-baglantilari/:parentId/onayla", requireRole("STUDENT"), parentController.approveParentLink);

router.get("/", requireRole("ADMIN"), userController.listUsers);
router.patch("/:id/durum", requireRole("ADMIN"), userController.toggleUserActive);

export default router;
