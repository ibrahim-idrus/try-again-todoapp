import { useEffect, useState } from "react"
import { useFormik } from "formik"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import PostSection, { type PostItem } from "./PostSection"

type TaskFormValues = {
  title: string
  description: string
  dueDate: string
}

export default function IsiNugget() {
  const [formOpen, setFormOpen] = useState(false)
  const [posts, setPosts] = useState<PostItem[]>([])
  const [isLoadingPosts, setIsLoadingPosts] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true

    async function loadPosts() {
      setIsLoadingPosts(true)
      setLoadError(null)

      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts")
        if (!response.ok) {
          throw new Error("Gagal mengambil data post.")
        }

        const data = (await response.json()) as PostItem[]
        if (mounted) {
          setPosts(data.slice(0, 12))
        }
      } catch (error) {
        if (mounted) {
          setLoadError(
            error instanceof Error ? error.message : "Terjadi kesalahan saat GET posts."
          )
        }
      } finally {
        if (mounted) {
          setIsLoadingPosts(false)
        }
      }
    }

    void loadPosts()

    return () => {
      mounted = false
    }
  }, [])

  const formik = useFormik<TaskFormValues>({
    initialValues: {
      title: "",
      description: "",
      dueDate: "",
    },
    validate: (values) => {
      const errors: Partial<Record<keyof TaskFormValues, string>> = {}

      if (!values.title.trim()) {
        errors.title = "Judul tugas wajib diisi."
      }
      if (values.title.trim().length > 60) {
        errors.title = "Judul maksimal 60 karakter."
      }
      if (values.description.trim().length > 200) {
        errors.description = "Deskripsi maksimal 200 karakter."
      }

      return errors
    },
    onSubmit: async (values, helpers) => {
      helpers.setStatus(undefined)

      try {
        const payload = {
          title: values.title.trim(),
          body: values.description.trim(),
          userId: 1,
          dueDate: values.dueDate || undefined,
        }

        const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        })

        if (!response.ok) {
          throw new Error("Gagal menyimpan post baru.")
        }

        const createdPost = (await response.json()) as PostItem
        setPosts((prev) => [{ ...createdPost, dueDate: payload.dueDate }, ...prev])
        helpers.resetForm()
        setFormOpen(false)
      } catch (error) {
        helpers.setStatus(
          error instanceof Error ? error.message : "Terjadi kesalahan saat POST post."
        )
      } finally {
        helpers.setSubmitting(false)
      }
    },
  })

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b bg-background/95 backdrop-blur">
        <div className="mx-auto w-full max-w-6xl px-4 py-3 md:px-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground">
                HOME PAGE
              </p>
              <h1 className="text-xl font-bold text-slate-900">Isi Nugget</h1>
            </div>

            <Dialog open={formOpen} onOpenChange={setFormOpen}>
              <DialogTrigger asChild>
                <Button size="sm">Tambah Tugas</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Tambah Tugas Baru</DialogTitle>
                  <DialogDescription>
                    Isi detail tugas lalu klik simpan.
                  </DialogDescription>
                </DialogHeader>

                <form className="space-y-4" onSubmit={formik.handleSubmit}>
                  <div className="space-y-2">
                    <Label htmlFor="title">Judul</Label>
                    <Input
                      id="title"
                      name="title"
                      placeholder="Contoh: Belajar Formik"
                      value={formik.values.title}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                    {formik.touched.title && formik.errors.title ? (
                      <p className="text-xs text-red-500">{formik.errors.title}</p>
                    ) : null}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Deskripsi</Label>
                    <Textarea
                      id="description"
                      name="description"
                      placeholder="Tulis detail tugasmu..."
                      value={formik.values.description}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                    {formik.touched.description && formik.errors.description ? (
                      <p className="text-xs text-red-500">
                        {formik.errors.description}
                      </p>
                    ) : null}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dueDate">Deadline</Label>
                    <Input
                      id="dueDate"
                      name="dueDate"
                      type="date"
                      value={formik.values.dueDate}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                  </div>

                  <DialogFooter>
                    <Button
                      type="button"
                      variant="outline"
                      disabled={formik.isSubmitting}
                      onClick={() => setFormOpen(false)}
                    >
                      Batal
                    </Button>
                    <Button type="submit" disabled={formik.isSubmitting}>
                      {formik.isSubmitting ? "Menyimpan..." : "Simpan Tugas"}
                    </Button>
                  </DialogFooter>
                  {formik.status ? (
                    <p className="text-sm text-red-500">{String(formik.status)}</p>
                  ) : null}
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      <section className="mx-auto w-full max-w-6xl px-4 py-6 md:px-8 md:py-8">
        <div className="rounded-2xl bg-gradient-to-r from-cyan-700 to-emerald-600 p-6 text-white shadow-lg md:p-8">
          <h2 className="text-2xl font-bold md:text-3xl">Selamat datang!</h2>
          <p className="mt-2 max-w-xl text-sm text-white/90 md:text-base">
            Atur daftar tugasmu lebih cepat. Header ini sudah pakai komponen
            Shadcn supaya konsisten dengan style project kamu.
          </p>
        </div>

        <PostSection
          posts={posts}
          isLoadingPosts={isLoadingPosts}
          loadError={loadError}
        />
      </section>
    </main>
  )
}
