import {defineArrayMember, defineField, defineType} from 'sanity'
import {DocumentsIcon} from '@sanity/icons/Documents'

export const specTable = defineType({
  name: 'specTable',
  title: 'Specification Table',
  type: 'object',
  icon: DocumentsIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Table Heading',
      type: 'string',
      description: 'e.g., BIM Tolerance & LOD Requirements',
    }),
    defineField({
      name: 'rows',
      title: 'Specification Rows',
      type: 'array',
      of: [defineArrayMember({type: 'technicalSpec'})],
      validation: (rule) => rule.min(1).required(),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      rows: 'rows',
    },
    prepare({title, rows}) {
      const count = Array.isArray(rows) ? rows.length : 0
      return {
        title: title || 'Specification Table',
        subtitle: `${count} row${count === 1 ? '' : 's'}`,
      }
    },
  },
})
