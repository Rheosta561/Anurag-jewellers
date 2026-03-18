import { Suspense } from "react";
import View3DPageClient from "../../components/View3DPageClient";

function View3DPageFallback() {
  return (
    <main className="px-6 py-20">
      <div className="mx-auto w-full max-w-6xl">
        <div className="glass animated-border rounded-3xl p-8 text-sm text-[color:var(--muted)]">
          Loading 3D viewer...
        </div>
      </div>
    </main>
  );
}

export default function View3DPage() {
  return (
    <Suspense fallback={<View3DPageFallback />}>
      <View3DPageClient />
    </Suspense>
  );
}
