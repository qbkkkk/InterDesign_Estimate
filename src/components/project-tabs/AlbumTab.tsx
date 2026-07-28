import { useRef, useState } from 'react'
import { FileText, Eye, RefreshCw, UploadCloud, Trash2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/Common'
import { useToast } from '@/components/ui/Toast'

interface AlbumFile {
  file: File
  pages?: number
  size: string
}

export function AlbumTab() {
  const toast = useToast()
  const inputRef = useRef<HTMLInputElement>(null)

  const [album, setAlbum] = useState<AlbumFile | null>({
    file: new File([], 'ДП_1603_АЛЬБОМ.pdf'),
    pages: 42,
    size: '31.4 МБ',
  })

  function handleUpload(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0]

    if (!file) return

    if (file.type !== 'application/pdf') {
      toast(
        'Потрібен PDF файл',
        'warning'
      )
      return
    }

    setAlbum({
      file,
      size: `${(file.size / 1024 / 1024).toFixed(1)} МБ`,
    })

    toast(
      'Альбом завантажено',
      'success'
    )
  }


  function removeFile() {
    setAlbum(null)

    toast(
      'Альбом видалено',
      'info'
    )
  }


  function preview() {
    if (!album) return

    if (!album.file.size) {
      toast(
        'Демо файл. Завантажте реальний PDF',
        'info'
      )
      return
    }

    const url = URL.createObjectURL(album.file)

    window.open(
      url,
      '_blank'
    )
  }


  if (!album) {
    return (
      <EmptyState
        icon={
          <UploadCloud className="h-5 w-5" />
        }
        title="Дизайн-альбом не завантажено"
        description="Завантажте PDF альбом для аналізу креслень та специфікацій"
        action={
          <>
            <input
              ref={inputRef}
              type="file"
              accept="application/pdf"
              hidden
              onChange={handleUpload}
            />

            <Button
              variant="secondary"
              size="sm"
              onClick={() =>
                inputRef.current?.click()
              }
            >
              Завантажити PDF
            </Button>
          </>
        }
      />
    )
  }


  return (
    <Card>
      <CardContent>

        <input
          ref={inputRef}
          type="file"
          accept="application/pdf"
          hidden
          onChange={handleUpload}
        />


        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
              <FileText className="h-5 w-5" />
            </div>


            <div>
              <p className="text-sm font-medium text-[var(--color-text)]">
                {album.file.name}
              </p>

              <p className="text-xs text-[var(--color-text-muted)]">
                {album.pages
                  ? `${album.pages} сторінок · `
                  : ''
                }
                {album.size}
              </p>
            </div>

          </div>



          <div className="flex gap-2">

            <Button
              variant="secondary"
              size="sm"
              onClick={preview}
            >
              <Eye className="h-4 w-4" />
              Перегляд
            </Button>


            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                inputRef.current?.click()
              }
            >
              <RefreshCw className="h-4 w-4" />
              Замінити
            </Button>


            <Button
              variant="outline"
              size="sm"
              onClick={removeFile}
            >
              <Trash2 className="h-4 w-4" />
            </Button>

          </div>

        </div>



        <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-6">

          {
            Array.from({
              length: album.pages
                ? Math.min(album.pages, 6)
                : 0
            })
            .map((_, i) => (

              <div
                key={i}
                className="flex aspect-[3/4] items-center justify-center rounded-lg border border-[var(--color-border)] bg-[#0D1420] text-[10px] text-[var(--color-text-dim)]"
              >
                стор. {i + 1}
              </div>

            ))
          }

        </div>


      </CardContent>
    </Card>
  )
}
