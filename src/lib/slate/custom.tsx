import { RenderElementProps, RenderLeafProps } from "slate-react"
import type { LinkElement } from "../../../slate"

export const RenderCodeElement = (props: RenderElementProps) => {
    return (
        <pre {...props.attributes} className="slate code-block">
            <code>{props.children}</code>
        </pre>
    )
}

export const RenderBlockQuoteElement = (props: RenderElementProps) => {
    return (
        <blockquote {...props.attributes} className="slate block-quote">
            {props.children}
        </blockquote>
    )
}

export const RenderLinkElement = (props: RenderElementProps) => {
    return (
        <a href={(props.element as LinkElement).url}
            {...props.attributes}
            className="slate link"
            style={{ color: 'blue', textDecoration: 'underline' }}
        >
            {props.children}
        </a>
    )
}

export const RenderParagraphElement = (props: RenderElementProps) => {
    return <p {...props.attributes} className="slate paragraph">{props.children}</p>
}

export const RenderLeaf = (props: RenderLeafProps) => {

    let className = "slate-leaf";

    if (props.leaf.bold) {
        className += " bold";
    }

    if (props.leaf.italic) {
        className += " italic";
    }
    
    if (props.leaf.underline) {
        className += " underline";
    }

    if (props.leaf.strikethrough) {
        className += " strikethrough";
    }

    return (
        <span
            {...props.attributes}

            className={className}

            style={
                {
                    fontWeight: props.leaf.bold ? 'bold' : 'normal',
                    fontStyle: props.leaf.italic ? 'italic' : 'normal',
                    textDecoration: props.leaf.underline ? 'underline' : props.leaf.strikethrough ? 'line-through' : 'none',
                }
            }
        >
            {props.children}
        </span>
    )
}
