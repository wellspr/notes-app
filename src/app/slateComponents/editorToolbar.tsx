import { EditorControls } from "@/lib/slate";
import type { Editor } from "slate";

export const EditorToolbar = ({ editor }: { editor: Editor }) => {
    return (
        <div>
            <button
                onMouseDown={event => {
                    event.preventDefault();
                    EditorControls.toggleCodeBlock(editor);
                }}
            >
                Code Block
            </button>
            <button
                onMouseDown={event => {
                    event.preventDefault();
                    EditorControls.toggleBlockquote(editor);
                }}
            >
                Blockquote
            </button>
            <button
                onMouseDown={event => {
                    event.preventDefault();
                    EditorControls.toggleBold(editor);
                }}
            >
                Bold
            </button>
            <button
                onMouseDown={event => {
                    event.preventDefault();
                    EditorControls.toggleItalic(editor);
                }}
            >
                Italic
            </button>
            <button
                onMouseDown={event => {
                    event.preventDefault();
                    EditorControls.toggleUnderline(editor);
                }}
            >
                Underline
            </button>
            <button
                onMouseDown={event => {
                    event.preventDefault();
                    EditorControls.toggleStrikethrough(editor);
                }}
            >
                Strikethrough
            </button>
            <button
                onMouseDown={event => {
                    event.preventDefault();
                    EditorControls.clearFormatting(editor);
                }}
            >
                Remove Formatting
            </button>
        </div>
    );
}