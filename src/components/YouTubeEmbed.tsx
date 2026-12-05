interface YouTubeEmbedProps {
  youtubeId: string
  title: string
}

export function YouTubeEmbed({ youtubeId, title }: YouTubeEmbedProps) {
  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-gray-100 bg-gray-900 shadow-md">
      <div className="aspect-video w-full">
        <iframe
          src={`https://www.youtube.com/embed/${youtubeId}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="h-full w-full"
        />
      </div>
      <p className="bg-white px-4 py-3 text-sm font-medium text-gray-700">{title}</p>
    </div>
  )
}