import {defineField, defineType} from 'sanity'
import {InfoOutlineIcon} from '@sanity/icons/InfoOutline'

export const callout = defineType({
  name: 'callout',
  title: 'Engineering Callout',
  type: 'object',
  icon: InfoOutlineIcon,
  fields: [
    defineField({
      name: 'tone',
      title: 'Callout Type',
      type: 'string',
      options: {
        list: [
          {title: 'Technical Note', value: 'note'},
          {title: 'Best Practice / Tip', value: 'tip'},
          {title: 'Warning / Clash Alert', value: 'warning'},
          {title: 'Standard / Specification', value: 'spec'},
        ],
        layout: 'radio',
      },
      initialValue: 'note',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Heading',
      type: 'string',
    }),
    defineField({
      name: 'content',
      title: 'Message',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'content',
      tone: 'tone',
    },
    prepare({title, subtitle, tone}) {
      const label = tone ? `[${String(tone).toUpperCase()}] ` : ''
      return {
        title: `${label}${title || 'Engineering Callout'}`,
        subtitle,
      }
    },
  },
})
