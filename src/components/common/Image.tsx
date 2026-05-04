import type {ImgHTMLAttributes} from "react";

type ImageProps = ImgHTMLAttributes<HTMLImageElement> & {
    fallback?: string
}

export default function Image(
    {
        src,
        alt,
        fallback = "https://via.placeholder.com/150",
        ...rest
    }: ImageProps)
{
    return (
        <img src={src || fallback}
             alt={alt}
             loading="lazy"
             {...rest}
        />
    )
}
