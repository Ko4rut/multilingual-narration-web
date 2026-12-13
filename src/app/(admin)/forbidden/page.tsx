import { ShieldX } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ForbiddenPage() {
  return (
    <section className="grid min-h-full place-items-center p-6 text-center">
      <div className="grid max-w-md justify-items-center gap-4">
        <ShieldX aria-hidden="true" className="size-12 text-destructive" />
        <h1 className="text-2xl font-semibold">Insufficient permission</h1>
        <p className="text-sm text-muted-foreground">
          Your role does not allow access to this management function.
        </p>
        <Button asChild>
          <Link href="/profile">Open profile</Link>
        </Button>
      </div>
    </section>
  );
}
