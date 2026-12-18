import {defineField, defineType} from 'sanity'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {CogIcon} from '@sanity/icons/Cog'
import {SearchIcon} from '@sanity/icons/Search'

function createSlugFromTitle(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 96)
}

export const post = defineType({
  name: 'post',
  title: 'Blog Post',
  type: 'document',
  icon: DocumentTextIcon,
  groups: [
    {name: 'content', title: 'Content', icon: DocumentTextIcon, default: true},
    {name: 'details', title: 'Metadata & Specs', icon: CogIcon},
    {name: 'seo', title: 'SEO & Social', icon: SearchIcon},
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'content',
      description: 'Headline of the article. Used to generate the URL slug automatically.',
      validation: (rule) =>
        rule.required().max(120).warning('Keep headlines under 120 characters for clean card layout.'),
    }),
    defineField({
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      group: 'content',
      description: 'Auto-generated from the title so the article URL (/blog/your-title) matches it.',
      options: {
        source: 'title',
        maxLength: 96,
        slugify: createSlugFromTitle,
      },
      validation: (rule) =>
        rule.required().custom(async (slug, context) => {
          if (!slug?.current) return 'A URL slug is required.'
          if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug.current)) {
            return 'Slug must use lowercase letters, numbers, and hyphens only.'
          }

          const client = context.getClient({apiVersion: '2026-02-01'})
          const id = context.document?._id?.replace(/^drafts\./, '')
          const existing = await client.fetch<number>(
            `count(*[_type == "post" && slug.current == $slug && !(_id in [$id, $draftId])])`,
            {
              slug: slug.current,
              id: id || '',
              draftId: id ? `drafts.${id}` : '',
            },
          )

          return existing === 0 || 'Another blog post already uses this URL slug.'
        }),
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt / Summary',
      type: 'text',
      rows: 3,
      group: 'content',
      description: 'Short technical summary shown on the /blog listing page and used as SEO fallback.',
      validation: (rule) =>
        rule.required().max(260).warning('Keep excerpts concise (under 260 characters).'),
    }),
    defineField({
      name: 'mainImage',
      title: 'Cover Image',
      type: 'image',
      group: 'content',
      description: 'Recommended size: 1080 × 540 px (2:1 ratio) so cards and headers align with zero cropping.',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative Text',
          type: 'string',
          description: 'Describe the image for accessibility and SEO.',
          validation: (rule) => rule.required().warning('Alt text is recommended for SEO.'),
        }),
        defineField({
          name: 'caption',
          title: 'Caption',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'body',
      title: 'Article Body',
      type: 'blockContent',
      group: 'content',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{type: 'category'}],
      group: 'details',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'reference',
      to: [{type: 'author'}],
      group: 'details',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published Date',
      type: 'datetime',
      group: 'details',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'readTime',
      title: 'Read Time (minutes)',
      type: 'number',
      group: 'details',
      description: 'Optional manual read time in minutes; calculated automatically if left empty.',
      validation: (rule) => rule.min(1).max(120).integer(),
    }),
    defineField({
      name: 'featured',
      title: 'Featured Article',
      type: 'boolean',
      group: 'details',
      description: 'Highlight this post at the top of the /blog page.',
      initialValue: false,
    }),
    defineField({
      name: 'tags',
      title: 'Technical Tags',
      type: 'array',
      group: 'details',
      of: [{type: 'string'}],
      options: {
        layout: 'tags',
      },
      validation: (rule) => rule.unique().max(8).warning('Keep to 8 or fewer tags.'),
    }),
    defineField({
      name: 'technicalSpecs',
      title: 'Article Technical Specifications',
      type: 'array',
      group: 'details',
      description:
        'Optional key-value BIM metadata shown in the article sidebar (e.g., Standard: ISO 19650, LOD: LOD 500).',
      of: [{type: 'technicalSpec'}],
    }),
    defineField({
      name: 'seo',
      title: 'SEO Overrides',
      type: 'seo',
      group: 'seo',
    }),
  ],
  orderings: [
    {
      title: 'Published Date (Newest)',
      name: 'publishedAtDesc',
      by: [{field: 'publishedAt', direction: 'desc'}],
    },
    {
      title: 'Published Date (Oldest)',
      name: 'publishedAtAsc',
      by: [{field: 'publishedAt', direction: 'asc'}],
    },
    {
      title: 'Title (A–Z)',
      name: 'titleAsc',
      by: [{field: 'title', direction: 'asc'}],
    },
  ],
  preview: {
    select: {
      title: 'title',
      author: 'author.name',
      category: 'category.title',
      publishedAt: 'publishedAt',
      media: 'mainImage',
    },
    prepare({title, author, category, publishedAt, media}) {
      const dateStr = publishedAt
        ? new Date(publishedAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })
        : 'Unscheduled'
      const subtitleParts = [category, author ? `by ${author}` : null, dateStr].filter(Boolean)
      return {
        title: title || 'Untitled Post',
        subtitle: subtitleParts.join(' · '),
        media,
      }
    },
  },
})
