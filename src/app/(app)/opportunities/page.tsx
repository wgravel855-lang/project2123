import { OpportunityExplorer } from "@/components/app/OpportunityExplorer";
import { getOpportunityFeed } from "@/lib/demo-data";

export default function OpportunitiesPage() {
  const feed = getOpportunityFeed();
  return (
    <div className="space-y-6">
      <div>
        <div className="eyebrow mb-2">Opportunity Finder</div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink">Rising products, ranked</h1>
        <p className="mt-1.5 max-w-2xl text-ink-muted">
          A live feed of products scored by demand, margin, trend and competition. Filter by niche and saturation to
          find what&apos;s worth testing this week.
        </p>
      </div>
      <OpportunityExplorer feed={feed} />
    </div>
  );
}
