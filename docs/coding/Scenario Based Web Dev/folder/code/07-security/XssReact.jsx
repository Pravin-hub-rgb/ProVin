// npm install dompurify
import DOMPurify from "dompurify";

export default function Comment({ text, html }) {
  return (
    <div>
      {/* Safe: React escapes this automatically */}
      <p>{text}</p>

      {/* Dangerous unless sanitised first */}
      <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(html) }} />
    </div>
  );
}
