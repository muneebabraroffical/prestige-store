import { createFileRoute } from "@tanstack/react-router";
import { DashboardOverview } from "./admin";
export const Route = createFileRoute("/admin/dashboard")({ component: DashboardOverview });
