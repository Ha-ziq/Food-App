// Shows the Rails error messages for one form field, in red.
//   label    - the field name to show, e.g. "Name"
//   messages - that field's errors from Rails, e.g. ["can't be blank"]
//              (undefined when the field has no errors, so nothing is shown)
export default function FieldError({ label, messages }) {
  if (!messages) return null

  return <p className="text-red-600 text-sm">{label} {messages.join(', ')}</p>
}
