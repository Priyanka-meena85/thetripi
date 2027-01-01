import sanitizeHtml from "sanitize-html";

/**
 * Blog bodies are HTML from the admin rich-text editor (tiptap starter-kit + link + image)
 * and are rendered with dangerouslySetInnerHTML, so strip anything the editor can't produce:
 * scripts, event handlers, iframes, style attributes, javascript:/data: URLs.
 */
export function sanitizeBlogHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: [
      "p", "br", "hr", "h1", "h2", "h3", "h4", "h5", "h6",
      "strong", "b", "em", "i", "u", "s", "strike", "code", "pre", "blockquote",
      "ul", "ol", "li", "a", "img",
    ],
    allowedAttributes: {
      a: ["href", "title", "target", "rel"],
      img: ["src", "alt", "title", "width", "height"],
      ol: ["start"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesByTag: { img: ["http", "https"] },
    allowProtocolRelative: false,
    transformTags: {
      // Any link that opens a new tab must not get a handle on this window.
      a: (tagName, attribs) => ({
        tagName,
        attribs: attribs.target ? { ...attribs, target: "_blank", rel: "noopener noreferrer nofollow" } : attribs,
      }),
    },
  });
}
