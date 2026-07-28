import { useMemo, useState } from 'react'
import {
  Calculator,
  FileDown,
  FileSpreadsheet,
  Plus,
  Trash2,
} from 'lucide-react'

import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { formatCurrency } from '@/lib/utils'
import { useToast } from '@/components/ui/Toast'


interface EstimateItem {
  id: string
  work: string
  material: string
  quantity: number
  unit: string
  price: number
  type: 'material' | 'labour'
}



const defaultRows: EstimateItem[] = [
  {
    id: '1',
    work: 'Укладання плитки',
    material: 'Leoceramika Grafito',
    quantity: 34,
    unit: 'м²',
    price: 1450,
    type: 'material',
  },
  {
    id: '2',
    work: 'Монтаж освітлення',
    material: 'Atmolight Orbit',
    quantity: 12,
    unit: 'шт',
    price: 2100,
    type: 'material',
  },
  {
    id: '3',
    work: 'Фарбування стін',
    material: 'Tikkurila Joker',
    quantity: 210,
    unit: 'м²',
    price: 340,
    type: 'labour',
  },
]



export function EstimateTab() {

  const toast = useToast()

  const [rows,setRows] =
    useState<EstimateItem[]>(defaultRows)



  const totals = useMemo(()=>{

    const materials =
      rows
        .filter(r=>r.type==='material')
        .reduce(
          (sum,r)=>
            sum + r.quantity*r.price,
          0
        )


    const labour =
      rows
        .filter(r=>r.type==='labour')
        .reduce(
          (sum,r)=>
            sum + r.quantity*r.price,
          0
        )


    return {
      materials,
      labour,
      total: materials+labour,
    }

  },[rows])




  function updateRow(
    id:string,
    key:keyof EstimateItem,
    value:string
  ){

    setRows(prev=>

      prev.map(row=>

        row.id===id

          ? {
              ...row,
              [key]:

                key==='quantity' ||
                key==='price'

                ? Number(value)

                : value
            }

          : row

      )

    )

  }





  function addRow(){

    setRows(prev=>[

      ...prev,

      {
        id:
          crypto.randomUUID(),

        work:'Нова робота',

        material:'',

        quantity:1,

        unit:'шт',

        price:0,

        type:'material',
      }

    ])

  }





  function deleteRow(id:string){

    setRows(prev=>
      prev.filter(
        r=>r.id!==id
      )
    )

  }





  return (

    <div>


      <div className="mb-4 flex flex-wrap justify-between gap-3">


        <div className="flex gap-2">


          <Button
            variant="secondary"
            size="sm"
            onClick={()=>
              toast(
                'Кошторис перераховано',
                'success'
              )
            }
          >

            <Calculator className="h-4 w-4"/>
            Розрахувати

          </Button>


          <Button
            variant="outline"
            size="sm"
            onClick={addRow}
          >

            <Plus className="h-4 w-4"/>
            Додати позицію

          </Button>


        </div>



        <div className="flex gap-2">


          <Button
            variant="outline"
            size="sm"
            onClick={()=>
              toast(
                'Експорт Excel',
                'info'
              )
            }
          >

            <FileSpreadsheet className="h-4 w-4"/>
            Excel

          </Button>



          <Button
            variant="outline"
            size="sm"
            onClick={()=>
              toast(
                'Експорт PDF',
                'info'
              )
            }
          >

            <FileDown className="h-4 w-4"/>
            PDF

          </Button>


        </div>


      </div>






      <div className="overflow-x-auto rounded-xl border border-[var(--color-border)]">


        <table className="w-full min-w-[900px] text-sm">


          <thead>

            <tr className="border-b border-[var(--color-border)] bg-white/[0.02] text-xs text-[var(--color-text-muted)]">


              <th className="px-4 py-3 text-left">
                Робота
              </th>


              <th className="px-4 py-3 text-left">
                Матеріал
              </th>


              <th className="px-4 py-3 text-right">
                Кількість
              </th>


              <th className="px-4 py-3">
                Од.
              </th>


              <th className="px-4 py-3 text-right">
                Ціна
              </th>


              <th className="px-4 py-3 text-right">
                Сума
              </th>


              <th />

            </tr>


          </thead>




          <tbody>


            {
              rows.map(row=>(


                <tr
                  key={row.id}
                  className="border-b border-[var(--color-border)]"
                >


                  <td className="px-4 py-2">

                    <input
                      value={row.work}
                      onChange={e=>
                        updateRow(
                          row.id,
                          'work',
                          e.target.value
                        )
                      }
                      className="w-full bg-transparent"
                    />

                  </td>



                  <td className="px-4 py-2">

                    <input
                      value={row.material}
                      onChange={e=>
                        updateRow(
                          row.id,
                          'material',
                          e.target.value
                        )
                      }
                      className="w-full bg-transparent"
                    />

                  </td>



                  <td className="px-4 py-2">

                    <input
                      type="number"
                      value={row.quantity}
                      onChange={e=>
                        updateRow(
                          row.id,
                          'quantity',
                          e.target.value
                        )
                      }
                      className="w-20 bg-transparent text-right"
                    />

                  </td>



                  <td className="px-4 py-2">
                    {row.unit}
                  </td>



                  <td className="px-4 py-2 text-right">

                    <input
                      type="number"
                      value={row.price}
                      onChange={e=>
                        updateRow(
                          row.id,
                          'price',
                          e.target.value
                        )
                      }
                      className="w-24 bg-transparent text-right"
                    />

                  </td>



                  <td className="px-4 py-2 text-right font-medium">

                    {formatCurrency(
                      row.quantity *
                      row.price
                    )}

                  </td>



                  <td className="px-4">

                    <button
                      onClick={()=>
                        deleteRow(row.id)
                      }
                    >

                      <Trash2 className="h-4 w-4 text-red-400"/>

                    </button>

                  </td>


                </tr>


              ))
            }


          </tbody>


        </table>


      </div>






      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">


        <Card>
          <CardContent>

            <p className="text-xs text-[var(--color-text-muted)]">
              Матеріали
            </p>

            <p className="mt-1 text-xl font-semibold">
              {formatCurrency(totals.materials)}
            </p>

          </CardContent>
        </Card>




        <Card>
          <CardContent>

            <p className="text-xs text-[var(--color-text-muted)]">
              Роботи
            </p>

            <p className="mt-1 text-xl font-semibold">
              {formatCurrency(totals.labour)}
            </p>

          </CardContent>
        </Card>




        <Card className="border-[var(--color-accent)]/30">

          <CardContent>

            <p className="text-xs text-[var(--color-text-muted)]">
              Загальна сума
            </p>

            <p className="mt-1 text-xl font-semibold text-[var(--color-accent)]">
              {formatCurrency(totals.total)}
            </p>

          </CardContent>

        </Card>


      </div>


    </div>

  )
}
