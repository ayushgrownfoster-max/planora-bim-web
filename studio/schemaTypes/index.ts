import {post} from './documents/post'
import {author} from './documents/author'
import {category} from './documents/category'
import {blockContent} from './objects/block-content'
import {seo} from './objects/seo'
import {technicalSpec} from './objects/technical-spec'
import {pteImage} from './blocks/pte-image'
import {callout} from './blocks/callout'
import {codeSnippet} from './blocks/code-snippet'
import {specTable} from './blocks/spec-table'

export const schemaTypes = [
  // Documents
  post,
  category,
  author,

  // Objects & Rich Text
  blockContent,
  seo,
  technicalSpec,

  // Custom Portable Text Blocks
  pteImage,
  callout,
  codeSnippet,
  specTable,
]
