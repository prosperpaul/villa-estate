import { listAgents } from "@/lib/agents-store";
import { listAllResidences } from "@/lib/residences";
import AdminAgentsClient from "./AdminAgentsClient";

export default async function AdminAgentsPage() {
  const agents = await listAgents({ includeArchived: true });
  const residences = await listAllResidences();
  return <AdminAgentsClient agents={agents} residences={residences} />;
}
