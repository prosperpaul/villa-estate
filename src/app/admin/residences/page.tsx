import { listAllResidences } from "@/lib/residences";
import { listAgents } from "@/lib/agents-store";
import AdminResidencesClient from "./AdminResidencesClient";

export default async function AdminResidencesPage() {
  const agents = await listAgents({ includeArchived: true });
  const residences = await listAllResidences();
  return <AdminResidencesClient residences={residences} agents={agents} />;
}
