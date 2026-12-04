import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-5xl font-bold font-mono">404</h1>
      <p className="mt-2 text-muted-foreground">The route you requested does not exist.</p>
      <Button nativeButton={false} className="mt-6" render={<Link to="/" />}>
        Back to Home
      </Button>
    </div>
  );
}