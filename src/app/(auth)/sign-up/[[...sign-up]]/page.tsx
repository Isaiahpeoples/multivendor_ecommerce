import ClerkAuthPanel from "@/components/auth/clerk-auth-panel";
import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="h-screen w-full grid place-content-center px-4">
      <ClerkAuthPanel>
        <SignUp />
      </ClerkAuthPanel>
    </div>
  );
}
