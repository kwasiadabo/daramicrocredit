import { PlusIcon } from "../icons.jsx";

export default function FaqItem({ question, children }) {
  return (
    <details className="faq-item">
      <summary>
        {question}
        <span className="plus">
          <PlusIcon />
        </span>
      </summary>
      <p className="faq-body">{children}</p>
    </details>
  );
}
