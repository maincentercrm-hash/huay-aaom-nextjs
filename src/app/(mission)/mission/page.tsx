// Next Imports


import { getConfig } from "@/actions/server/getConfig";
import MainMission from "@/components/client/mainMission";
import { ConfigProvider } from "@/components/context/configContext";

import type { Config } from "@/types/administrator/configTypes";


export default async function Page() {
  const config: Config | null = await getConfig();



  return (
    <div className="max-w-md m-auto w-full border-x h-screen relative">
      <ConfigProvider value={config}>

        <MainMission />
      </ConfigProvider>

    </div>
  )
}

export const dynamic = 'force-dynamic';
