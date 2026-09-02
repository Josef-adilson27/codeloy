import { BackendStatus } from "@/lib/connection_health/BackendStatus";

export default function BackendHealthLayout() {
  return (
    <div className=" flex h-[100vh]">
      <BackendStatus />
    </div>
  );
}
