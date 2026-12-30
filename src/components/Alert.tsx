import { FC, ReactNode } from "react";

interface AlertProps {
  type: "info" | "warning";
  className?: string;
  children: ReactNode;
}

/**
 * Bootstrap alert for use in articles.
 *
 * In MDX files, put a blank line after the opening tag and before the closing
 * tag, and write the contents as Markdown. JSX tags that Prettier splits over
 * multiple lines, such as links, are otherwise turned into separate paragraphs
 * by MDX.
 */
const Alert: FC<AlertProps> = ({ type, className, children }) => (
  <div
    className={`alert alert-${type}${className ? ` ${className}` : ""}`}
    role="alert"
  >
    {children}
  </div>
);

export default Alert;
