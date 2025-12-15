import { useContext, useEffect, useMemo, useRef, useState } from 'react'

// MUI Imports

import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'

import type { TextFieldProps } from '@mui/material/TextField'

// Third-party Imports
import classnames from 'classnames'
import {
  useReactTable,
  getCoreRowModel,

  getSortedRowModel,
  flexRender,
  createColumnHelper
} from '@tanstack/react-table'
import { rankItem } from '@tanstack/match-sorter-utils'
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import type { ColumnFiltersState, FilterFn, ColumnDef } from '@tanstack/react-table'
import type { RankingInfo } from '@tanstack/match-sorter-utils'

import IconButton from '@mui/material/IconButton'

import Avatar from '@mui/material/Avatar'



import ChevronRight from '@/@menu/svg/ChevronRight'
import CustomTextField from '@/@core/components/mui/TextField'
import styles from '@core/styles/table.module.css'
import type { TypeClient, ClientsResponse } from '@/types/typeClient'
import { ItemsContext } from './MainClient'
import GetDateTimeOnly from '@/views/getDateTimeOnly'
import TablePaginationComponent from './TablePaginationComponent'

declare module '@tanstack/react-table' {
  interface FilterFns {
    fuzzy: FilterFn<unknown>
  }
  interface FilterMeta {
    itemRank: RankingInfo
  }
}


const columnHelper = createColumnHelper<TypeClient>()

const fuzzyFilter: FilterFn<any> = (row, columnId, value, addMeta) => {

  // Handle other columns normally
  const itemRank = rankItem(row.getValue(columnId), value);

  addMeta({
    itemRank
  });

  return itemRank.passed;
};


// A debounced input react component
const DebouncedInput = ({
  value: initialValue,
  onChange,
  debounce = 500,
  ...props
}: {
  value: string | number
  onChange: (value: string | number) => void
  debounce?: number
} & TextFieldProps) => {
  // States
  const [value, setValue] = useState(initialValue)

  useEffect(() => {
    setValue(initialValue)
  }, [initialValue])

  useEffect(() => {
    const timeout = setTimeout(() => {
      onChange(value)
    }, debounce)

    return () => clearTimeout(timeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  return <CustomTextField {...props} value={value} onChange={e => setValue(e.target.value)} />
}

interface TableClientProps {
  data: ClientsResponse;
  isLoading: boolean;
}

const TableClient = ({ data: clientsData, isLoading }: TableClientProps) => {

  const { open, setSelect, setOpenDel, currentPage, setCurrentPage, pageSize, searchTerm, setSearchTerm } = useContext(ItemsContext);

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [data, setData] = useState<TypeClient[]>(clientsData?.clients || []);



  const handleClickOpenDel = (data: TypeClient) => () => {
    setSelect(data)
    setOpenDel(true)
  };


  // Refs
  const descriptionElementRef = useRef<HTMLElement>(null)

  useEffect(() => {
    // อัปเดตข้อมูลเมื่อ clientsData เปลี่ยนแปลง
    if (clientsData?.clients) {
      setData(clientsData.clients);
    }
  }, [clientsData])


  useEffect(() => {

    if (open) {
      const { current: descriptionElement } = descriptionElementRef

      if (descriptionElement !== null) {
        descriptionElement.focus()
      }
    }

  }, [open])



  const columns = useMemo<ColumnDef<TypeClient, any>[]>(
    () => [


      columnHelper.accessor('displayName', {
        cell: info => (
          <div className='flex gap-2'>
            <Avatar src={info.row.original.pictureUrl} alt={info.row.original.displayName} />
            <div className='block leading-none my-auto'>
              <p>{info.getValue()}</p>
              <span className='text-xs'> เข้าใช้งาน : <GetDateTimeOnly date={info.row.original.createdAt} /></span>
            </div>
          </div>
        ),
        header: 'ชื่อไลน์'
      }),

      columnHelper.accessor('phoneNumber', {
        cell: info => (info.getValue() ? info.getValue() : 'ยังไม่ผูกบัญชี'),
        header: 'โทรศัพท์'
      }),

      columnHelper.accessor('statusMessage', {
        cell: info => info.getValue() || '-',
        header: 'สถานะ'
      }),

      columnHelper.accessor('updatedAt', {
        cell: info => (
          <GetDateTimeOnly date={info.getValue()} />
        ),
        header: 'อัพเดทล่าสุด'
      }),




      {
        // Custom accessor for combined title
        accessor: 'more_detail',
        cell: info => (
          <div className='flex gap-0'>



            <IconButton aria-label='capture screenshot' size='large' color='error' onClick={handleClickOpenDel(info.row.original)}>
              <i className='tabler-trash text-[28px]' />
            </IconButton>


          </div >
        ),
        header: 'จัดการข้อมูล',

      }

    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  )

  const table = useReactTable({
    data,
    columns,
    filterFns: {
      fuzzy: fuzzyFilter
    },
    state: {
      columnFilters
    },
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),

    // ปิด client-side pagination และ filtering เพราะเราใช้ server-side
    manualPagination: true,
    manualFiltering: true,
    pageCount: clientsData?.pagination.total_pages || 0,
  });

  useEffect(() => {

    if (table.getState().columnFilters[0]?.id === 'url') {
      if (table.getState().sorting[0]?.id !== 'url') {
        table.setSorting([{ id: 'url', desc: false }]);

      }
    }
  }, [table]);

  return (


    <Card className='mt-4'>
      <CardHeader
        title='ข้อมูลทั้งหมด'
        action={
          <DebouncedInput
            value={searchTerm ?? ''}
            onChange={value => {
              setSearchTerm(String(value));

              // รีเซ็ตไปหน้าแรกเมื่อค้นหาใหม่
              setCurrentPage(1);
            }}
            placeholder='ค้นหาจากข้อมูลทั้งหมด...'
          />
        }
      />
      <div className='overflow-x-auto'>
        <table className={styles.table}>
          <thead>
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => {
                  return (
                    <th key={header.id}>
                      {header.isPlaceholder ? null : (
                        <>
                          <div
                            className={classnames({
                              'flex items-center': header.column.getIsSorted(),
                              'cursor-pointer select-none': header.column.getCanSort()
                            })}
                            onClick={header.column.getToggleSortingHandler()}
                          >
                            {flexRender(header.column.columnDef.header, header.getContext())}
                            {{
                              asc: <ChevronRight fontSize='1.25rem' className='-rotate-90' />,
                              desc: <ChevronRight fontSize='1.25rem' className='rotate-90' />
                            }[header.column.getIsSorted() as 'asc' | 'desc'] ?? null}
                          </div>

                        </>
                      )}
                    </th>
                  )
                })}
              </tr>
            ))}
          </thead>
          {isLoading ? (
            <tbody>
              <tr>
                <td colSpan={table.getVisibleFlatColumns().length} className='text-center py-8'>
                  กำลังโหลดข้อมูล...
                </td>
              </tr>
            </tbody>
          ) : data.length === 0 ? (
            <tbody>
              <tr>
                <td colSpan={table.getVisibleFlatColumns().length} className='text-center py-8'>
                  ไม่พบข้อมูล
                </td>
              </tr>
            </tbody>
          ) : (
            <tbody>
              {table.getRowModel().rows.map(row => {
                return (
                  <tr key={row.id}>
                    {row.getVisibleCells().map(cell => {
                      return <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                    })}
                  </tr>
                )
              })}
            </tbody>
          )}
        </table>

      </div>


      <TablePaginationComponent
        count={clientsData?.pagination.total_count || 0}
        rowsPerPage={pageSize}
        page={currentPage - 1} // Material-UI uses 0-based indexing
        currentPage={currentPage}
        totalPages={clientsData?.pagination.total_pages || 0}
        onPageChange={(_, page) => {
          setCurrentPage(page + 1); // Convert back to 1-based for API
        }}
        labelDisplayedRows={({ from, to, count }) =>
          `${from}-${to} จาก ${count !== -1 ? count : `มากกว่า ${to}`}`
        }
      />
    </Card >
  );
};

export default TableClient;
