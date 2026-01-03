import { link } from "fs";
import { Editor, Element, Transforms } from "slate";

export const EditorControls = {
    toggleBold: (editor: Editor) => {
        editor.getMarks()?.bold ?
            Editor.removeMark(editor, 'bold') :
            Editor.addMark(editor, 'bold', true);
    },
    toggleItalic: (editor: Editor) => {
        editor.getMarks()?.italic ?
            Editor.removeMark(editor, 'italic') :
            Editor.addMark(editor, 'italic', true);
    },
    toggleUnderline: (editor: Editor) => {
        editor.getMarks()?.underline ?
            Editor.removeMark(editor, 'underline') :
            Editor.addMark(editor, 'underline', true);
    },
    toggleStrikethrough: (editor: Editor) => {
        editor.getMarks()?.strikethrough ?
            Editor.removeMark(editor, 'strikethrough') :
            Editor.addMark(editor, 'strikethrough', true);
    },
    toggleCodeBlock: (editor: Editor) => {
        const [match] = Editor.nodes(editor, {
            match: n => Element.isElement(n) && n.type === 'code',
        });

        Transforms.setNodes(editor,
            { type: match ? 'paragraph' : 'code' },
            { match: n => Element.isElement(n) && Editor.isBlock(editor, n) }
        );
    },
    clearFormatting: (editor: Editor) => {
        Editor.removeMark(editor, 'bold');
        Editor.removeMark(editor, 'italic');
        Editor.removeMark(editor, 'underline');
        Editor.removeMark(editor, 'strikethrough');
    },
    toggleBlockquote: (editor: Editor) => {
        const [match] = Editor.nodes(editor, {
            match: n => Element.isElement(n) && n.type === 'blockquote',
        });

        Transforms.setNodes(editor,
            { type: match ? 'paragraph' : 'blockquote' },
            { match: n => Element.isElement(n) && Editor.isBlock(editor, n) }
        );
    },
    createLink: (editor: Editor, url: string) => {
        const link: Element = { type: 'link', url, children: [] };
        Transforms.insertNodes(editor, link);
    }
}