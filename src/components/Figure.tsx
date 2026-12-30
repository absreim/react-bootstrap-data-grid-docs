import { FC } from "react";

interface FigureProps {
  src: string;
  /** Displayed below the image and also used as its alt text */
  caption: string;
}

const Figure: FC<FigureProps> = ({ src, caption }) => (
  <figure>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={src} alt={caption} />
    <figcaption>{caption}</figcaption>
  </figure>
);

export default Figure;
