import type {StructureResolver} from 'sanity/structure'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {TagIcon} from '@sanity/icons/Tag'
import {UserIcon} from '@sanity/icons/User'

const STRUCTURED_TYPES = ['post', 'category', 'author']

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Planora BIM CMS')
    .items([
      S.documentTypeListItem('post').title('Blog Posts').icon(DocumentTextIcon),
      S.documentTypeListItem('category').title('Categories').icon(TagIcon),
      S.documentTypeListItem('author').title('Authors').icon(UserIcon),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (listItem) => !STRUCTURED_TYPES.includes(listItem.getId() as string),
      ),
    ])
