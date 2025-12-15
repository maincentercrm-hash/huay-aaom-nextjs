'use client'

import Link from 'next/link';

import IconButton from '@mui/material/IconButton';

import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';

import DialogsMessage from './dialogMessage';

type propsNavClienr = {
  title: string;
  url: string;
  nav_color: string | undefined;
  nav_text_color: string | undefined;
  userId: string | undefined;
}



const NavClient = ({ title, url, nav_color, nav_text_color, userId }: propsNavClienr) => {



  return (
    <div className="grid grid-cols-3 gap-2 p-4 min-h-[65px]">

      <IconButton aria-label="back" size="small" className="bg-white my-auto mr-auto" style={{ border: nav_color, borderStyle: 'solid', borderWidth: 2 }}>
        <Link href={url} className='flex'>
          <ArrowBackIosNewIcon fontSize="inherit" className="text-backgroundDefault text-[16px]" style={{ color: nav_color }} />
        </Link>
      </IconButton>
      <h3 className="text-center my-auto text-[30px]" style={{ color: nav_text_color }}>{title}</h3>

      <DialogsMessage userId={userId} />



    </div>
  )
}

export default NavClient
