import { ReviewTable } from "@/components/reviews/review-table";
import { AppShell } from "@/components/shared/app-shell";

export default function ReviewsPage() {
  return (
    <AppShell>
      <header className="mb-6">
        <h2 className="text-2xl font-semibold">Reviews</h2>
        <p className="text-sm text-slate-600">Approve AI drafts, edit responses, and publish safely.</p>
      </header>
      <ReviewTable />
    </AppShell>
  );
}

