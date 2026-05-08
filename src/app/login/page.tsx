import { Suspense } from "react";

import { LoginForm } from "@/components/login-form";
import { LoadingView } from "@/components/status-view";

export default function LoginPage() {
  return (
    <Suspense fallback={<LoadingView label="Loading login" />}>
      <LoginForm />
    </Suspense>
  );
}
