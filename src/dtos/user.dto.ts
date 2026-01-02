import { z } from "zod";
import { UserScheme } from "../types/user.type";

export const UpdateUserDto = UserScheme.pick({
    uid: true,
    fullName: true,
    email: true,
    contactNo:true,
}).extend({
    fullName: UserScheme.shape.fullName.optional(),
    email: UserScheme.shape.email.optional(),
    contactNo:UserScheme.shape.contactNo.optional(),
    updatedAt: UserScheme.shape.updatedAt.optional(),
});
export type UpdateUserDto = z.infer<typeof UpdateUserDto>;