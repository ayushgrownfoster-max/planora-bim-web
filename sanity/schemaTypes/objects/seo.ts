import {defineField, defineType} from 'sanity'
import {SearchIcon} from '@sanity/icons/Search'

export const seo = defineType({
  name: 'seo',
  title: 'SEO & Social',
  type: 'object',
  icon: SearchIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'SEO Title',
      type: 'string',
      description: 'Overrides the article title in search results if provided.',
      validation: (rule) => rule.max(70).warning('Keep SEO titles under 70 characters.'),
    }),
    defineField({
      name: 'description',
      title: 'Meta Description',
      type: 'text',
      rows: 3,
      description: 'Overrides the excerpt for search engine snippets.',
      validation: (rule) => rule.max(160).warning('Keep meta descriptions under 160 characters.'),
    }),
    defineField({
      name: 'image',
      title: 'Social Share Image (OG)',
      type: 'image',
      description: 'Recommended 1200x630px. Falls back to the post cover image.',
      options: {hotspot: true},
    }),
    defineField({
      name: 'noIndex',
      title: 'Hide from Search Engines (noindex)',
      type: 'boolean',
      initialValue: false,
    }),
  ],
})
