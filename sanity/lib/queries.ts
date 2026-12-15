import { defineQuery } from "next-sanity";

const imageFields = /* groq */ `
  asset->{
    _id,
    url,
    metadata {
      lqip,
      dimensions {
        width,
        height
      }
    }
  },
  alt,
  caption,
  hotspot,
  crop
`;

export const POSTS_QUERY = defineQuery(/* groq */ `
  *[_type == "post" && defined(slug.current)]
  | order(featured desc, publishedAt desc, _createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    readTime,
    featured,
    tags,
    "wordCount": length(string::split(pt::text(body), " ")),
    mainImage {
      ${imageFields}
    },
    category->{
      _id,
      title,
      "slug": slug.current
    },
    author->{
      _id,
      name,
      role,
      image {
        ${imageFields}
      }
    }
  }
`);

export const CATEGORIES_QUERY = defineQuery(/* groq */ `
  *[_type == "category"] | order(title asc) {
    _id,
    title,
    "slug": slug.current,
    description
  }
`);

export const POST_SLUGS_QUERY = defineQuery(/* groq */ `
  *[_type == "post" && defined(slug.current)] {
    "slug": slug.current
  }
`);

export const POST_BY_SLUG_QUERY = defineQuery(/* groq */ `
  *[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    _updatedAt,
    readTime,
    featured,
    tags,
    "wordCount": length(string::split(pt::text(body), " ")),
    technicalSpecs[] {
      _key,
      label,
      value
    },
    mainImage {
      ${imageFields}
    },
    category->{
      _id,
      title,
      "slug": slug.current
    },
    author->{
      _id,
      name,
      role,
      bio,
      image {
        ${imageFields}
      }
    },
    body[] {
      ...,
      markDefs[] {
        ...,
        _type == "internalPostLink" => {
          ...,
          "slug": reference->slug.current,
          "title": reference->title
        }
      },
      _type == "pteImage" => {
        _key,
        _type,
        alt,
        caption,
        image {
          ${imageFields}
        }
      },
      _type == "callout" => {
        _key,
        _type,
        tone,
        title,
        content
      },
      _type == "codeSnippet" => {
        _key,
        _type,
        filename,
        language,
        code
      },
      _type == "specTable" => {
        _key,
        _type,
        title,
        rows[] {
          _key,
          label,
          value
        }
      }
    },
    "relatedPosts": *[
      _type == "post" &&
      _id != ^._id &&
      defined(slug.current) &&
      category._ref == ^.category._ref
    ] | order(publishedAt desc)[0...2] {
      _id,
      title,
      "slug": slug.current,
      excerpt,
      publishedAt,
      category->{
        title
      },
      author->{
        name
      }
    }
  }
`);

export const POST_METADATA_QUERY = defineQuery(/* groq */ `
  *[_type == "post" && slug.current == $slug][0] {
    "title": coalesce(seo.title, title),
    "description": coalesce(seo.description, excerpt, ""),
    "ogImage": coalesce(seo.image, mainImage) {
      asset->{
        _id,
        url
      },
      alt
    },
    "noIndex": seo.noIndex == true
  }
`);

export const SITEMAP_QUERY = defineQuery(/* groq */ `
  *[_type == "post" && defined(slug.current) && seo.noIndex != true] {
    "slug": slug.current,
    _updatedAt
  }
`);
