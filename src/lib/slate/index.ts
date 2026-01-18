import { Editor, Element, Transforms } from "slate";
import { CustomText, ImageElement, LinkElement } from "../../../slate";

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
    createLink: (editor: Editor, url: string, text: string) => {
        try {
            const link: LinkElement = { type: 'link', url, children: [{ text }] };

            if (editor.selection) {
                const [start, end] = Editor.edges(editor, editor.selection!);

                const nodes = Editor.nodes(editor, {
                    at: start,
                    match: n => Element.isElement(n) && n.type === "link",
                });

                const [match] = nodes;

                if (match) {
                    Transforms.unwrapNodes(editor, {
                        at: start,
                        match: n => Element.isElement(n) && n.type === "link",
                    });

                    Transforms.insertNodes(editor, link, {
                        at: editor.selection,
                        select: true,
                    });
                } else {
                    Transforms.insertText(editor, " ", { at: editor.selection });

                    Transforms.insertNodes(editor, link, {
                        at: start,
                        select: true,
                    });
                }
            } else {
                Transforms.insertText(editor, " ", { at: [0, 0] });

                Transforms.insertNodes(editor, link, {
                    at: [0, 0],
                    select: true,
                });
            }
            Transforms.move(editor, { distance: text.length });
        } catch (err) {
            console.log(err);
        }
    },
    removeLink: (editor: Editor) => {
        const convertToText = () => {
            if (editor.selection) {
                const text = Editor.string(editor, editor.selection!);
                Editor.deleteFragment(editor);
                Transforms.insertText(editor, text);
            }
        };

        convertToText();
    },
    pasteLink: (editor: Editor, pastedData: string) => {
        try {
            const url = new URL(pastedData);
            EditorControls.createLink(editor, url.href, pastedData);
            return;

        } catch (err) {
            console.log(err);
        }

        const text: CustomText = { text: pastedData };
        Transforms.insertNodes(editor, text);
    },
    getLinkInfo: (editor: Editor) => {
        const [start, end] = Editor.edges(editor, editor.selection!);

        const nodes = Editor.nodes(editor, {
            at: start,
            match: n => Element.isElement(n) && Editor.isBlock(editor, n) && n.type === "link",
        });

        nodes.forEach((node) => {
            const link = node[0] as LinkElement;
            const text = link.children[0].text

            console.log(link.url, text);
        });
    },
    addImage: (editor: Editor, src: string, alt: string) => {
        if (editor.selection) {
            const [start, end] = Editor.edges(editor, editor.selection!);

            const image: ImageElement = { type: "image", src, alt, children: [{ text: "" }] };

            /* Add an empty paragraph first... */
            Transforms.insertNodes(editor, {
                type: 'paragraph',
                children: [{ text: "" }]
            });

            /* ...and put the image before it, to create an empty line after the image is created */
            Transforms.insertNodes(editor, image, { at: start });
        }
    }
}

