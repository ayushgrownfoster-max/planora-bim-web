import {defineField, defineType} from 'sanity'
import {CogIcon} from '@sanity/icons/Cog'

export const technicalSpec = defineType({
  name: 'technicalSpec',
  title: 'Technical Specification',
  type: 'object',
  icon: CogIcon,
  fields: [
    defineField({
      name: 'label',
      title: 'Parameter Label',
      type: 'string',
      description: 'e.g., Workflow Standard, Target LOD, Authoring Tool',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'value',
      title: 'Value',
      type: 'string',
      description: 'e.g., ISO 19650-2, LOD 500, Autodesk Revit + Navisworks',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'label',
      subtitle: 'value',
    },
  },
})
