import { LayerStack } from "@/components/lab/layer-stack";

export const metadata = {
  title: "Lab — Layer stack",
  robots: { index: false },
};

export default function LabPage() {
  return (
    <>
      <LayerStack />
      <div className="h-[40vh]" />
    </>
  );
}
