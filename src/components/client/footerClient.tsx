'use client'

import type { Config } from "@/types/administrator/configTypes"
import DialogsCondition from "./dialogCondition"
import DialogsHistory from "./dialogHistory"
import DialogsContact from "./dialogContact"


type propsFooterClient = {
  userId: string | undefined;
  config: Config | undefined; // ใช้ type ที่เหมาะสมแทน any
}

const FooterClient = ({ userId, config }: propsFooterClient) => {



  return (
    <div className="fixed z-[99999] shadow-md bg-white text-black rounded-t-4xl max-w-md w-full border bottom-0 left-1/2 -translate-x-1/2">
      <div className="grid grid-cols-3 gap-2 text-center p-4">
        <DialogsHistory userId={userId} config={config} />
        <DialogsCondition config={config} />

        <DialogsContact config={config} />





      </div>
    </div>
  )
}

export default FooterClient
