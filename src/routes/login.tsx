import { createFileRoute, redirect } from "@tanstack/react-router";
import LoginSimple from "../pages/Login";

export const Route = createFileRoute("/login")({
  staticData: { title: "Sign in" },
  beforeLoad: ({ context }) => {
    if (context.auth) {
      throw redirect({ to: "/" });
    }
  },
  component: () => <LoginSimple />,
});
