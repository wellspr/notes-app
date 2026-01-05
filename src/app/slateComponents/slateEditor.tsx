"use client";

import { EditorToolbar } from "@/app/slateComponents/editorToolbar";
import { EditorControls } from "@/lib/slate";
import { RenderBlockQuoteElement, RenderCodeElement, RenderLeaf, RenderLinkElement, RenderParagraphElement } from "@/lib/slate/custom";
import { Dispatch, SetStateAction, useCallback, useState } from "react";
import { createEditor, Descendant } from "slate";
import { Slate, Editable, withReact, RenderElementProps, RenderLeafProps } from "slate-react";


export default function SlateEditor({
    noteTitle,
    setNoteTitle,
    noteContent,
    setNoteContent,
    mode,
    children,
}: {
    noteTitle: string,
    setNoteTitle?: Dispatch<SetStateAction<string>>,
    noteContent: Descendant[],
    setNoteContent?: Dispatch<SetStateAction<Descendant[]>>,
    mode?: "edit" | "view",
    children?: React.ReactNode
}) {

    const [editor] = useState(() => withReact(createEditor()));

    const renderElement = useCallback((props: RenderElementProps) => {
        switch (props.element.type) {
            case 'code':
                return <RenderCodeElement {...props} />;
            case 'blockquote':
                return <RenderBlockQuoteElement {...props} />;
            case 'link':
                return <RenderLinkElement {...props} />;
            default:
                return <RenderParagraphElement {...props} />
        }
    }, []);

    const renderLeaf = useCallback((props: RenderLeafProps) => {
        return <RenderLeaf {...props} />
    }, [])

    return (
        <Slate
            editor={editor}
            initialValue={noteContent}
            onChange={setNoteContent ? value => setNoteContent(value) : undefined}
        >
            {
                mode === "edit" &&
                <input
                    type="text"
                    value={noteTitle}
                    onChange={setNoteTitle ? event => setNoteTitle(event.target.value) : undefined}
                />
            }

            {
                mode === "edit" &&
                <EditorToolbar editor={editor} />
            }

            <Editable
                placeholder="Write your note here..."
                renderElement={renderElement}
                renderLeaf={renderLeaf}
                readOnly={mode === "view"}
                onKeyDown={event => {

                    if (!event.ctrlKey) {
                        return;
                    }

                    if (event.key === 'b') {
                        event.preventDefault();
                        EditorControls.toggleBold(editor);
                    }

                    if (event.key === 'u') {
                        event.preventDefault();
                        EditorControls.toggleUnderline(editor);
                    }

                    if (event.key === 's') {
                        event.preventDefault();
                        EditorControls.toggleStrikethrough(editor);
                    }

                    if (event.key === 'i') {
                        event.preventDefault();
                        EditorControls.toggleItalic(editor);
                    }
                }}
            />

            {children}
        </Slate>
    );
}