import ClerkAuthPanel from "@/components/auth/clerk-auth-panel";
import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="h-screen w-full grid place-content-center px-4">
      <ClerkAuthPanel>
        <SignIn />
      </ClerkAuthPanel>
    </div>
  );
}
