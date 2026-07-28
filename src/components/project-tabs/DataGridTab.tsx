import { useMemo, useState } from 'react'
import { ArrowUpDown, Filter, Plus, Trash2 } from 'lucide-react'
import { SearchInput } from '@/components/ui/Common'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

export interface GridColumn {
  key: string
  label: string
  editable?: boolean
  align?: 'left' | 'right' | 'center'
}


type Row = Record<string, string | number>


export function DataGridTab({
  columns,
  rows: initialRows,
  filterKey,
  onChange,
}: {
  columns: GridColumn[]
  rows: Row[]
  filterKey?: string
  onChange?: (rows: Row[]) => void
}) {

  const [rows, setRows] = useState<Row[]>(initialRows)

  const [query, setQuery] = useState('')
  const [filterValue, setFilterValue] = useState('Усі')

  const [sortKey, setSortKey] =
    useState<string | null>(null)

  const [sortAsc, setSortAsc] =
    useState(true)



  const filterOptions = useMemo(() => {

    if (!filterKey) return []

    return [
      'Усі',
      ...Array.from(
        new Set(
          rows.map(
            r => String(r[filterKey])
          )
        )
      ),
    ]

  }, [filterKey, rows])



  const visible = useMemo(() => {

    let data = rows.map((row, index) => ({
      row,
      index,
    }))


    data = data.filter(({ row }) =>
      Object.values(row)
        .join(' ')
        .toLowerCase()
        .includes(query.toLowerCase())
    )


    if (
      filterKey &&
      filterValue !== 'Усі'
    ) {
      data = data.filter(
        ({ row }) =>
          String(row[filterKey]) === filterValue
      )
    }


    if(sortKey){

      data.sort((a,b)=>{

        const av = a.row[sortKey]
        const bv = b.row[sortKey]


        const result =
          typeof av === 'number' &&
          typeof bv === 'number'
            ? av - bv
            : String(av)
                .localeCompare(String(bv))


        return sortAsc
          ? result
          : -result

      })

    }


    return data

  }, [
    rows,
    query,
    filterKey,
    filterValue,
    sortKey,
    sortAsc
  ])




  function updateCell(
    index:number,
    key:string,
    value:string
  ){

    const updated =
      rows.map((row,i)=>
        i === index
          ? {
              ...row,
              [key]: value,
            }
          : row
      )


    setRows(updated)

    onChange?.(updated)

  }




  function addRow(){

    const newRow:Row = {}

    columns.forEach(col=>{
      newRow[col.key] = ''
    })


    const updated=[
      ...rows,
      newRow,
    ]


    setRows(updated)

    onChange?.(updated)

  }





  function deleteRow(index:number){

    const updated =
      rows.filter(
        (_,i)=>i!==index
      )


    setRows(updated)

    onChange?.(updated)

  }




  function toggleSort(key:string){

    if(sortKey===key){

      setSortAsc(
        value=>!value
      )

    } else {

      setSortKey(key)
      setSortAsc(true)

    }

  }




  return (

    <div>


      <div className="mb-4 flex flex-wrap items-center gap-3">


        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Пошук по таблиці…"
        />



        {
          filterKey && (

            <div className="flex items-center gap-1.5">

              <Filter className="h-3.5 w-3.5 text-[var(--color-text-dim)]"/>


              <Select
                value={filterValue}
                onChange={
                  e=>setFilterValue(
                    e.target.value
                  )
                }
                className="w-40"
              >

                {
                  filterOptions.map(opt=>(

                    <option
                      key={opt}
                      value={opt}
                    >
                      {opt}
                    </option>

                  ))
                }

              </Select>

            </div>

          )
        }



        <Button
          variant="secondary"
          size="sm"
          onClick={addRow}
        >

          <Plus className="h-4 w-4"/>
          Додати

        </Button>



        <p className="ml-auto text-xs text-[var(--color-text-dim)]">

          {visible.length} з {rows.length} позицій

        </p>


      </div>





      <div className="overflow-x-auto rounded-xl border border-[var(--color-border)]">


        <table className="w-full min-w-[720px] text-sm">


          <thead>

            <tr className="border-b border-[var(--color-border)] bg-white/[0.02] text-left text-xs text-[var(--color-text-muted)]">


              {
                columns.map(col=>(

                  <th
                    key={col.key}
                    onClick={()=>
                      toggleSort(col.key)
                    }
                    className={cn(
                      'cursor-pointer select-none px-4 py-3 font-medium',
                      col.align==='right' &&
                      'text-right'
                    )}
                  >

                    <span className="inline-flex items-center gap-1">

                      {col.label}

                      <ArrowUpDown className="h-3 w-3 opacity-40"/>

                    </span>

                  </th>

                ))
              }


              <th className="px-4 py-3"/>


            </tr>


          </thead>




          <tbody>


            {
              visible.map(({row,index})=>(


                <tr
                  key={index}
                  className="border-b border-[var(--color-border)] last:border-0 hover:bg-white/[0.02]"
                >


                  {
                    columns.map(col=>(


                      <td
                        key={col.key}
                        className={cn(
                          'px-4 py-2.5 text-[var(--color-text)]',
                          col.align==='right' &&
                          'text-right'
                        )}
                      >


                        {
                          col.editable ? (

                            <input

                              value={
                                row[col.key] ?? ''
                              }

                              onChange={
                                e=>
                                  updateCell(
                                    index,
                                    col.key,
                                    e.target.value
                                  )
                              }

                              className="w-full min-w-[60px] rounded-md bg-transparent px-1.5 py-1 outline-none focus:bg-[#0D1420] focus:ring-1 focus:ring-[var(--color-accent)]/40"

                            />

                          ) : (

                            <span className="px-1.5">

                              {row[col.key]}

                            </span>

                          )

                        }


                      </td>


                    ))
                  }



                  <td className="px-4">

                    <button
                      onClick={()=>
                        deleteRow(index)
                      }
                      className="text-[var(--color-text-dim)] hover:text-red-400"
                    >

                      <Trash2 className="h-4 w-4"/>

                    </button>


                  </td>



                </tr>


              ))
            }



          </tbody>


        </table>


      </div>


    </div>

  )
}
