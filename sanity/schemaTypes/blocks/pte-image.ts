import {defineField, defineType} from 'sanity'
import {ImageIcon} from '@sanity/icons/Image'

export const pteImage = defineType({
  name: 'pteImage',
  title: 'Embedded Image',
  type: 'object',
  icon: ImageIcon,
  fields: [
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {hotspot: true},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'alt',
      title: 'Alternative Text',
      type: 'string',
      validation: (rule) => rule.required().warning('Alt text improves accessibility and SEO.'),
    }),
    defineField({
      name: 'caption',
      title: 'Caption',
      type: 'string',
    }),
  ],
  preview: {
    select: {
      title: 'caption',
      subtitle: 'alt',
      media: 'image',
    },
    prepare({title, subtitle, media}) {
      return {
        title: title || subtitle || 'Embedded Image',
        subtitle: title ? subtitle : undefined,
        media,
      }
    },
  },
})
