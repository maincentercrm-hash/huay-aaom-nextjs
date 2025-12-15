
type propsMainClienr = {
  title: string | undefined;
  slogan: string | undefined;
  nav_text_color: string | undefined;
}

const HeaderMainClient = ({ title, slogan, nav_text_color }: propsMainClienr) => {
  return (
    <div className="flex gap-2 p-4 min-h-[65px] justify-center">
      <div className="leading-none text-center">
        <h3 className='m-auto text-[30px]' style={{ color: nav_text_color }}>{title}</h3>
        <span style={{ color: nav_text_color }}>{slogan}</span>
      </div>
    </div>
  )
}

export default HeaderMainClient
