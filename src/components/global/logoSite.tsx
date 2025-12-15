import Image from "next/image"

import { useConfig } from "../context/configContext";

const LogoSite = () => {

  const { config } = useConfig();

  return (
    <>
      {config?.siteTemplate?.logo ? (
        <Image src={config?.siteTemplate?.logo} width={100} height={100} alt="logo" style={{ width: '100%', height: 'auto' }} />

      ) : (
        <></>
      )}

    </>
  )
}

export default LogoSite
