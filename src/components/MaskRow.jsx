// A bordered row whose accent band opens from the middle on hover, revealing alternate content.
// With `href` the whole row is a link.
export function MaskRow({ front, back, href, className = '' }) {
  const Tag = href ? 'a' : 'div'
  const props = href ? { href, target: '_blank', rel: 'noreferrer' } : { tabIndex: 0 }
  return (
    <Tag className={`mask-row ${className}`} data-cursor="contract" {...props}>
      <div className="mask-row_front">{front}</div>
      <div className="mask-row_back" aria-hidden="true">{back}</div>
    </Tag>
  )
}
