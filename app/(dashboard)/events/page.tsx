import Link from "next/link";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Plus } from "lucide-react";

import { db } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { EventTypeCard } from "@/components/EventTypeCard";

export default async function EventsPage() {
  const session = await auth();
  if (!session?.user?.id || !session.user.username) redirect("/login");

  const eventTypes = await db.eventType.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Event Types</h1>
          <p className="text-muted-foreground">
            Create and manage your booking pages.
          </p>
        </div>
        <Button asChild>
          <Link href="/events/new">
            <Plus className="mr-1 size-4" />
            New Event Type
          </Link>
        </Button>
      </div>

      {eventTypes.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-16 text-center">
          <p className="text-muted-foreground mb-4">
            You haven&apos;t created any event types yet.
          </p>
          <Button asChild>
            <Link href="/events/new">
              <Plus className="mr-1 size-4" />
              Create your first event type
            </Link>
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {eventTypes.map((et) => (
            <EventTypeCard
              key={et.id}
              id={et.id}
              title={et.title}
              slug={et.slug}
              description={et.description}
              duration={et.duration}
              videoCallProvider={et.videoCallProvider}
              isActive={et.isActive}
              username={session.user.username!}
            />
          ))}
        </div>
      )}
    </div>
  );
}
