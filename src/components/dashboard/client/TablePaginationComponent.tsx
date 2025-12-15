// MUI Imports
import Pagination from '@mui/material/Pagination'
import Typography from '@mui/material/Typography'

interface TablePaginationComponentProps {
  count: number;
  page: number;
  rowsPerPage: number;
  onPageChange: (event: React.MouseEvent<HTMLButtonElement> | null, page: number) => void;
  labelDisplayedRows?: (paginationInfo: { from: number; to: number; count: number }) => string;
  totalPages: number;
  currentPage: number;
}

const TablePaginationComponent: React.FC<TablePaginationComponentProps> = ({
  count,
  page,
  rowsPerPage,
  onPageChange,
  labelDisplayedRows,
  totalPages,
  currentPage
}) => {
  const from = count === 0 ? 0 : page * rowsPerPage + 1;
  const to = Math.min(count, (page + 1) * rowsPerPage);

  return (
    <div className='flex justify-between items-center flex-wrap pli-6 border-bs bs-auto plb-[12.5px] gap-2'>
      <Typography color='text.disabled'>
        {labelDisplayedRows
          ? labelDisplayedRows({ from, to, count })
          : `แสดง ${from}-${to} จากทั้งหมด ${count} รายการ`
        }
      </Typography>
      <Pagination
        shape='rounded'
        color='primary'
        variant='tonal'
        count={totalPages}
        page={currentPage}
        onChange={(_, page) => {
          onPageChange(null, page - 1) // Convert to 0-based for MUI TablePagination
        }}
        showFirstButton
        showLastButton
      />
    </div>
  )
}

export default TablePaginationComponent
