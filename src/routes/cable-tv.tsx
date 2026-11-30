import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/cable-tv")({
  beforeLoad: () => {
    throw redirect({ to: "/services" });
  },
});