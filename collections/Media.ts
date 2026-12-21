import { CACHE_TAGS } from '@/libs/cache-tags'
import { revalidateCollection } from '@/libs/revalidate'
import { CollectionConfig } from 'payload'
import { preventDeleteIfReferenced } from './hooks/preventDeleteIfReferenced'

export const Media: CollectionConfig = {
  slug: 'media',
  upload: {
    // Covers render through next/image, which can't optimize SVG and shouldn't serve HTML/PDF.
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif'],
    // Payload serves files with max-age=0, so every image-optimizer miss re-downloads the
    // original from S3 through a function. Let the CDN keep them.
    modifyResponseHeaders: ({ headers }) => {
      headers.set(
        'Cache-Control',
        'public, max-age=86400, s-maxage=2592000, stale-while-revalidate=86400',
      )
      return headers
    },
  },
  hooks: {
    ...revalidateCollection([CACHE_TAGS.projects]),
    beforeDelete: [
      preventDeleteIfReferenced([
        { collection: 'projects', field: 'featuredImage', label: 'project(s) as cover image' },
      ]),
    ],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
  ],
}
