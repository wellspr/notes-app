"use client";

import "./slateEditor.scss";
import { EditorToolbar } from "@/app/slateComponents/editorToolbar";
import { EditorControls } from "@/lib/slate";
import { RenderBlockQuoteElement, RenderCodeElement, RenderImageElement, RenderLeaf, RenderLinkElement, RenderParagraphElement } from "@/lib/slate/custom";
import { withImage, withLinks } from "@/lib/slate/plugins";
import { Dispatch, SetStateAction, useCallback, useState } from "react";
import { createEditor, Descendant } from "slate";
import { Slate, Editable, withReact, RenderElementProps, RenderLeafProps } from "slate-react";
import pipe from 'lodash/fp/pipe';

export default function SlateEditor({
    noteTitle,
    setNoteTitle,
    noteContent,
    setNoteContent,
    mode,
    customSaveButton,
    children,
}: {
    noteTitle: string,
    setNoteTitle?: Dispatch<SetStateAction<string>>,
    noteContent: Descendant[],
    setNoteContent?: Dispatch<SetStateAction<Descendant[]>>,
    mode?: "edit" | "view",
    customSaveButton?: React.ReactNode,
    children?: React.ReactNode
}) {

    const createEditorWithPlugins = pipe(
        withReact,
        withLinks,
        withImage
    );

    const [editor] = useState(() => createEditorWithPlugins(createEditor()));

    const renderElement = useCallback((props: RenderElementProps) => {
        switch (props.element.type) {
            case 'code':
                return <RenderCodeElement {...props} />;
            case 'blockquote':
                return <RenderBlockQuoteElement {...props} />;
            case 'link':
                return <RenderLinkElement {...props} />;
            case 'image':
                return < RenderImageElement { ...props } />;
            default:
                return <RenderParagraphElement {...props} />
        }
    }, []);

    const renderLeaf = useCallback((props: RenderLeafProps) => {
        return <RenderLeaf {...props} />
    }, []);

    return (
        <Slate
            editor={editor}
            
            initialValue={noteContent}
            onChange={setNoteContent ? value => setNoteContent(value) : undefined}
        >
            {
                mode === "edit" &&
                <>
                    <label htmlFor="note-title-input" className="note-title-label">Title:</label>

                    <input
                        id="note-title-input"
                        className="note-title-input"
                        type="text"
                        value={noteTitle}
                        onChange={setNoteTitle ? event => setNoteTitle(event.target.value) : undefined}
                        placeholder="Note Title"
                    />

                    <label htmlFor="note-content-editable" className="note-content-label">Content:</label>

                    <div className="editor-toolbar-area">
                        <EditorToolbar editor={editor} />
                        {customSaveButton}
                    </div>
                </>
            }

            <Editable
                id="note-content-editable"
                className="slate-editable"
                renderElement={renderElement}
                renderLeaf={renderLeaf}
                readOnly={mode === "view"}

                onPaste={event => {
                    event.preventDefault();

                    const pastedData = event.clipboardData.getData('text/plain');

                    console.log(pastedData);

                    EditorControls.pasteLink(editor, pastedData);
                }}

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

                onMouseUp={event => {
                    EditorControls.getLinkInfo(editor);
                }}
            />

            {children}
        </Slate>
    );
}