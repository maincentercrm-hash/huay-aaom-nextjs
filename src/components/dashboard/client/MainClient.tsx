'use client'

import { createContext, useState } from "react"

import { useClients } from "@/actions/useClients"
import type { TypeCommunity } from "@/types/typeCommunity"
import DialogDelete from "./DialogDelete"
import TableClient from "./TableClient"

export const ItemsContext = createContext<any>(null);

const MainClient = () => {
  const [open, setOpen] = useState<boolean>(false)
  const [openEdit, setOpenEdit] = useState<boolean>(false)
  const [openDel, setOpenDel] = useState<boolean>(false)

  const [update, setUpdate] = useState<boolean>(false)
  const [select, setSelect] = useState<TypeCommunity>();

  // เพิ่ม state สำหรับ pagination และ search
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [pageSize, setPageSize] = useState<number>(10)
  const [searchTerm, setSearchTerm] = useState<string>('')

  // ใช้ useClients hook แทน useRead
  const {
    data: clientsData,
    isLoading,
    isError,
    error
  } = useClients({
    page: currentPage,
    limit: pageSize,
    search: searchTerm
  });

  // Debug: ตรวจสอบว่า currentPage เปลี่ยนหรือไม่
  console.log('MainClient - currentPage:', currentPage, 'isLoading:', isLoading);

  return (
    <>
      <ItemsContext.Provider
        value={{
          open,
          setOpen,
          openEdit,
          setOpenEdit,
          update,
          setUpdate,
          select,
          setSelect,
          openDel,
          setOpenDel,

          // เพิ่ม pagination และ search controls
          currentPage,
          setCurrentPage,
          pageSize,
          setPageSize,
          searchTerm,
          setSearchTerm
        }}>

        {select && (
          <DialogDelete />
        )}

        {isLoading ? (
          <span>กำลังโหลดข้อมูล...</span>
        ) : isError ? (
          <span>เกิดข้อผิดพลาด: {error?.message}</span>
        ) : !clientsData ? (
          <span>ไม่พบข้อมูล</span>
        ) : (
          <TableClient
            data={clientsData}
            isLoading={isLoading}
          />
        )}
      </ItemsContext.Provider>
    </>
  )
}

export default MainClient
