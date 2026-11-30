import { createFileRoute, redirect } from "@tanstack/react-router";
import { TableFilter } from "../pages/TableFilter";

export const Route = createFileRoute("/list")({
  beforeLoad: ({ context, location }) => {
    console.log(context);
    if (!context.auth) {
      throw redirect({
        to: "/login",
        search: {
          redirect: location.href,
        },
      });
    }
  },
  component: () => <TableFilter />,
});
