import { services } from "@/data/services";

export const dynamic = "force-static";

export function GET() {
  return Response.json(Object.fromEntries(services.map((service) => [service.slug, service.shortTitle])));
}
