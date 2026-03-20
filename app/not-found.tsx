import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-6 px-4 animate-fade-in">
        <div className="space-y-2">
          <h1 className="text-7xl font-bold tracking-tighter text-primary">
            404
          </h1>
          <div className="h-1 w-16 bg-primary/30 mx-auto rounded-full" />
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-semibold tracking-tight">
            Page not found
          </h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            The page you&apos;re looking for doesn&apos;t exist or has been
            moved. Let&apos;s get you back on track.
          </p>
        </div>
        <div className="flex gap-3 justify-center">
          <Link
            href="/hrm"
            className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go to Dashboard
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center justify-center rounded-md border border-input px-5 py-2.5 text-sm font-medium transition-colors hover:bg-accent"
          >
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
