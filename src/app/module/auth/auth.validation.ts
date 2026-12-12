import z from "zod";

const PatientRegistrationZodSchema = z.object({
  name: z
    .string("Not A String!!")
    .min(3, "Name must atleast 3 characters long!!")
    .max(10, "Name must maximum 10 characters long!"),
  email: z.email("Please provided valid email!"),
  password: z
    .string()
    .min(8, "Password must be min 8 characters long.")
    .regex(/[a-z]/, "Password must contain atleast 1 lowercase")
    .regex(/[A-Z]/, "Password must contain atleast 1 uppercase")
    .regex(/[0-9]/, "Password must contain atleast 1 special")
    .regex(/[^A-Za-z0-9]/, "Password must contain atleast 1 special character"),
  patient: z
    .object({
      contactNumber: z.string().optional(),
    })
    .optional(),
});

const LoginZodSchema = z.object({
  email: z.email("Please provided valid email!"),
  password: z
    .string()
    .min(8, "Password must be min 8 characters long.")
    .regex(/[a-z]/, "Password must contain atleast 1 lowercase")
    .regex(/[A-Z]/, "Password must contain atleast 1 uppercase")
    .regex(/[0-9]/, "Password must contain atleast 1 special")
    .regex(/[^A-Za-z0-9]/, "Password must contain atleast 1 special character"),
});

export const UserValidation = {
  PatientRegistrationZodSchema,
  LoginZodSchema,
};
