
import MainClient from "@/components/client/mainClient";
import type { Config } from "@/types/administrator/configTypes";
import { getConfig } from "@/actions/server/getConfig";
import { ConfigProvider } from "@/components/context/configContext";

export default async function Page() {
  const config: Config | null = await getConfig();

  return (
    <div className="max-w-md m-auto w-full border-x h-screen relative">
      <ConfigProvider value={config}>
        <MainClient />
      </ConfigProvider>
    </div >
  )
}

export const dynamic = 'force-dynamic';
