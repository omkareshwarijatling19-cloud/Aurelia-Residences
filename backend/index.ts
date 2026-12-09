
import { Elysia, t } from "elysia";
import { cors } from "@elysiajs/cors";
import nodemailer from "nodemailer";

const app = new Elysia()
  .use(cors({
    origin: "http://localhost:3000",
  }))
  .post(
    "/book",
    async ({ body, set }) => {
      try {
        if (!process.env.EMAIL_USER || !process.env.EMAIL_APP_PASSWORD) {
          set.status = 500;
          return { success: false, message: "Email configuration is missing." };
        }

        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_APP_PASSWORD,
          },
        });

        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: process.env.EMAIL_USER,
          subject: "New Aurelia Residences Viewing Request",
          text: `
Name: ${body.name}
Email: ${body.email}
Phone: ${body.phone}
Preferred Date: ${body.date}
Message: ${body.message}
          `,
        });

        return {
          success: true,
          message: "Viewing request sent successfully!",
        };
      } catch (error) {
        console.error(error);
        set.status = 500;
        return { success: false, message: "Unable to send booking email." };
      }
    },
    {
      body: t.Object({
        name: t.String(),
        email: t.String(),
        phone: t.String(),
        date: t.String(),
        message: t.String(),
      }),
    }
  )
  .listen(3001);

console.log("Aurelia backend running at http://localhost:3001");

