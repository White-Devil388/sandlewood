import './ShinyText.css';

export default function ShinyText({ children, className = '' }) {
  return <span className={`shinyText ${className}`}>{children}</span>;
}
