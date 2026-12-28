import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen grid place-items-center bg-[#f5f5f5] px-4">
      <div className="bg-white rounded-md p-8 max-w-md text-center space-y-4">
        <h1 className="text-3xl font-bold">Page not found</h1>
        <p className="text-main-secondary">
          The page you requested is unavailable. Continue shopping or return to
          the homepage.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link href="/" className="text-orange-background underline">
            Go home
          </Link>
          <Link href="/browse" className="text-orange-background underline">
            Browse products
          </Link>
        </div>
      </div>
    </div>
  );
}
