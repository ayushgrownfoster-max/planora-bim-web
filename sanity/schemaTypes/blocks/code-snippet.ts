import {defineField, defineType} from 'sanity'
import {CodeBlockIcon} from '@sanity/icons/CodeBlock'

export const codeSnippet = defineType({
  name: 'codeSnippet',
  title: 'Code / Script Block',
  type: 'object',
  icon: CodeBlockIcon,
  fields: [
    defineField({
      name: 'filename',
      title: 'Filename / Script Name',
      type: 'string',
      description: 'e.g., clash_audit.py, revit_parameter_sync.cs',
    }),
    defineField({
      name: 'language',
      title: 'Language',
      type: 'string',
      options: {
        list: [
          {title: 'Python', value: 'python'},
          {title: 'C# (.NET / Revit API)', value: 'csharp'},
          {title: 'TypeScript', value: 'typescript'},
          {title: 'JSON / Schema', value: 'json'},
          {title: 'GROQ', value: 'groq'},
          {title: 'Shell / CLI', value: 'bash'},
          {title: 'Plain Text', value: 'text'},
        ],
      },
      initialValue: 'python',
    }),
    defineField({
      name: 'code',
      title: 'Code',
      type: 'text',
      rows: 10,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'filename',
      language: 'language',
      code: 'code',
    },
    prepare({title, language, code}) {
      return {
        title: title || `Code (${language || 'text'})`,
        subtitle: code ? String(code).slice(0, 60) : '',
      }
    },
  },
})
