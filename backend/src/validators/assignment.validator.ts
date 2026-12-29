import { z } from "zod";

export const createAssignmentSchema = z.object({
  body: z.object({
    title: z.string().trim().min(3, "Ödev başlığı en az 3 karakter olmalı.").max(200),
    description: z.string().max(2000).optional(),
    classLevel: z.number().int().min(5).max(12),
    dueDate: z.string().min(1, "Program tarihi gerekli."),
    startTime: z.string().regex(/^([01]\\d|2[0-3]):[0-5]\\d$/).optional(),
    endTime: z.string().regex(/^([01]\\d|2[0-3]):[0-5]\\d$/).optional(),
    testTarget: z.number().int().min(0).max(50).optional(),
    questionTarget: z.number().int().min(0).max(500).optional(),
    targetUserId: z.string().uuid().optional(),
    topicId: z.string().uuid().optional(),
  }),
});

export const completeSubmissionSchema = z.object({
  body: z.object({
    note: z.string().max(1000).optional(),
  }),
});
