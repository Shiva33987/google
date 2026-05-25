import { ReviewRecord } from "@/types/review";

const mockReviews: ReviewRecord[] = [
  {
    id: "r1",
    locationName: "Downtown Branch",
    reviewerName: "Priya S.",
    rating: 4,
    comment: "Great service and quick support!",
    aiDraft: "Thank you for your kind words. We are glad our team could help quickly.",
    status: "PENDING",
    createdAt: "2026-05-24T12:12:00.000Z"
  },
  {
    id: "r2",
    locationName: "Uptown Branch",
    reviewerName: "Alex M.",
    rating: 2,
    comment: "Waiting time was too long.",
    aiDraft: "Thank you for your feedback. We are reviewing staffing to improve wait times.",
    status: "APPROVED",
    createdAt: "2026-05-23T09:42:00.000Z"
  }
];

export function ReviewTable() {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-4 py-3 text-left font-medium text-slate-600">Reviewer</th>
            <th className="px-4 py-3 text-left font-medium text-slate-600">Location</th>
            <th className="px-4 py-3 text-left font-medium text-slate-600">Rating</th>
            <th className="px-4 py-3 text-left font-medium text-slate-600">Status</th>
            <th className="px-4 py-3 text-left font-medium text-slate-600">Draft</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {mockReviews.map((review) => (
            <tr key={review.id}>
              <td className="px-4 py-3">
                <p className="font-medium">{review.reviewerName}</p>
                <p className="text-xs text-slate-500">{review.comment}</p>
              </td>
              <td className="px-4 py-3">{review.locationName}</td>
              <td className="px-4 py-3">{review.rating}/5</td>
              <td className="px-4 py-3">{review.status}</td>
              <td className="px-4 py-3 text-slate-700">{review.aiDraft ?? "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

