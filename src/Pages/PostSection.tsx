import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export type PostItem = {
  id: number
  title: string
  body: string
  userId: number
  dueDate?: string
}

type CommentItem = {
  postId: number
  id: number
  name: string
  email: string
  body: string
}

type PostSectionProps = {
  posts: PostItem[]
  isLoadingPosts: boolean
  loadError: string | null
}

export default function PostSection({
  posts,
  isLoadingPosts,
  loadError,
}: PostSectionProps) {
  const [detailOpen, setDetailOpen] = useState(false)
  const [selectedPostId, setSelectedPostId] = useState<number | null>(null)
  const [selectedPost, setSelectedPost] = useState<PostItem | null>(null)
  const [isLoadingDetail, setIsLoadingDetail] = useState(false)
  const [detailError, setDetailError] = useState<string | null>(null)
  const [comments, setComments] = useState<CommentItem[]>([])
  const [isLoadingComments, setIsLoadingComments] = useState(false)
  const [commentError, setCommentError] = useState<string | null>(null)

  useEffect(() => {
    if (!detailOpen || selectedPostId === null) {
      return
    }

    let mounted = true

    async function loadPostDetail() {
      setIsLoadingDetail(true)
      setDetailError(null)

      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${selectedPostId}`
        )
        if (!response.ok) {
          throw new Error("Gagal mengambil detail post.")
        }

        const data = (await response.json()) as PostItem
        if (mounted) {
          setSelectedPost((prev) => ({
            id: data.id,
            title: data.title ?? prev?.title ?? "",
            body: data.body ?? prev?.body ?? "",
            userId: data.userId ?? prev?.userId ?? 1,
            dueDate: prev?.dueDate,
          }))
        }
      } catch (error) {
        if (mounted) {
          setDetailError(
            error instanceof Error
              ? error.message
              : "Terjadi kesalahan saat GET post by id."
          )
        }
      } finally {
        if (mounted) {
          setIsLoadingDetail(false)
        }
      }
    }

    async function loadComments() {
      setIsLoadingComments(true)
      setCommentError(null)

      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${selectedPostId}/comments`
        )
        if (!response.ok) {
          throw new Error("Gagal mengambil komentar post.")
        }

        const data = (await response.json()) as CommentItem[]
        if (mounted) {
          setComments(data)
        }
      } catch (error) {
        if (mounted) {
          setCommentError(
            error instanceof Error
              ? error.message
              : "Terjadi kesalahan saat GET comments."
          )
        }
      } finally {
        if (mounted) {
          setIsLoadingComments(false)
        }
      }
    }

    void loadPostDetail()
    void loadComments()

    return () => {
      mounted = false
    }
  }, [detailOpen, selectedPostId])

  function openPostDetail(post: PostItem) {
    setSelectedPost(post)
    setSelectedPostId(post.id)
    setDetailError(null)
    setCommentError(null)
    setComments([])
    setDetailOpen(true)
  }

  return (
    <>
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Daftar Post (GET API)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {isLoadingPosts ? (
            <p className="text-sm text-muted-foreground">Memuat data post...</p>
          ) : loadError ? (
            <p className="text-sm text-red-500">{loadError}</p>
          ) : posts.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Belum ada post. Klik tombol `Tambah Tugas` untuk POST data baru.
            </p>
          ) : (
            posts.map((post) => (
              <button
                key={post.id}
                type="button"
                onClick={() => openPostDetail(post)}
                className="w-full rounded-md border p-3 text-left transition hover:bg-slate-50"
              >
                <p className="font-semibold">{post.title}</p>
                {post.body ? (
                  <p className="mt-1 text-sm text-muted-foreground">{post.body}</p>
                ) : null}
                {post.dueDate ? (
                  <p className="mt-1 text-xs text-slate-500">
                    Deadline: {post.dueDate}
                  </p>
                ) : null}
              </button>
            ))
          )}
        </CardContent>
      </Card>

      <Dialog
        open={detailOpen}
        onOpenChange={(open) => {
          setDetailOpen(open)
          if (!open) {
            setDetailError(null)
            setCommentError(null)
            setComments([])
          }
        }}
      >
        <DialogContent className="w-[95vw] max-w-4xl">
          <DialogHeader>
            <DialogTitle>Detail Post</DialogTitle>
            <DialogDescription>
              Detail post dan komentar dimuat otomatis.
            </DialogDescription>
          </DialogHeader>

          {isLoadingDetail ? (
            <p className="text-sm text-muted-foreground">Memuat detail post...</p>
          ) : detailError ? (
            <p className="text-sm text-red-500">{detailError}</p>
          ) : selectedPost ? (
            <div className="space-y-5">
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground">Title</p>
                <p className="text-xl font-semibold">{selectedPost.title}</p>
              </div>
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground">Description</p>
                <p className="text-sm text-muted-foreground">{selectedPost.body}</p>
                {selectedPost.dueDate ? (
                  <p className="text-xs text-slate-500">
                    Deadline: {selectedPost.dueDate}
                  </p>
                ) : null}
              </div>

              <div className="space-y-3 border-t pt-4">
                <p className="text-sm font-semibold">Komentar</p>
                {isLoadingComments ? (
                  <p className="text-sm text-muted-foreground">Memuat komentar...</p>
                ) : commentError ? (
                  <p className="text-sm text-red-500">{commentError}</p>
                ) : comments.length === 0 ? (
                  <p className="text-sm text-muted-foreground">Belum ada komentar.</p>
                ) : (
                  <div className="max-h-[42vh] space-y-3 overflow-y-auto pr-1">
                    {comments.map((comment) => (
                      <div key={comment.id} className="rounded-md border bg-slate-50 p-3">
                        <p className="text-sm font-semibold">{comment.name}</p>
                        <p className="text-xs text-slate-500">{comment.email}</p>
                        <p className="mt-2 text-sm text-muted-foreground">{comment.body}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">Data post tidak tersedia.</p>
          )}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setDetailOpen(false)}>
              Tutup
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
