import { Editor, Element, Node, Path, Transforms } from "slate";

export const withLinks = (editor: Editor) => {
    const { isInline, normalizeNode, insertBreak } = editor;

    editor.isInline = (element: Element) => {
        return element.type === 'link' ? true : isInline(element);
    };

    // Override normalizeNode to handle empty links gracefully
    editor.normalizeNode = entry => {
        const [node, path] = entry;

        if (Element.isElement(node) && node.type === 'paragraph') {
            for (const [child, childPath] of Node.children(editor, path)) {
                if (Element.isElement(child) && child.type === 'link' && child.children[0].text === '') {
                    // If the link is empty, remove it
                    Transforms.removeNodes(editor, { at: childPath });
                    return; // Continue normalization
                }
            }
        }
        // Fall back to the original `normalizeNode` to apply the default schema
        normalizeNode(entry);
    };

    // Override insertBreak to break out of links correctly
    editor.insertBreak = (...args) => {
        const { selection } = editor;
        if (selection) {
            const [link] = Editor.nodes(editor, { match: n => Element.isElement(n) && n.type === 'link' });
            if (link) {
                // If inside a link, insert a default block after the link's parent
                Transforms.insertNodes(editor, { type: 'paragraph', children: [{ text: "" }] });
                // Move selection to the new block
                const newPath = Path.next(link[1]);
                Transforms.select(editor, Editor.start(editor, newPath));
                return;
            }
        }
        insertBreak(...args); // Fall back to default break behavior
    };

    return editor;
};


export const withImage = (editor: Editor) => {
    const { isVoid, insertBreak, deleteBackward } = editor;

    editor.isVoid = (element: Element) => {
        return element.type === 'image' ? true : isVoid(element);
    }

    editor.insertBreak = (...args) => {

        if (!editor.selection) {
            insertBreak(...args);
            return;
        };

        const parentPath = Path.parent(editor.selection.focus.path);
        const parentNode = Node.get(editor, parentPath) as Element;

        if (isVoid(parentNode)) {
            const nextPath = Path.next(parentPath);
            Transforms.insertNodes(
                editor,
                {
                    type: 'paragraph',
                    children: [{ text: '' }]
                },
                {
                    at: nextPath,
                    select: true // Focus on this node once inserted
                }
            );
        } else {
            insertBreak(...args);
        }
    }

    /* editor.deleteBackward = (...args) => {
        if (!editor.selection) {
            deleteBackward(...args);
            return;
        };

        const parentPath = Path.parent(editor.selection.focus.path);
        const parentNode = Node.get(editor, parentPath) as Element;

        if (isVoid(parentNode) || !Node.string(parentNode).length) {
            Transforms.removeNodes(editor, { at: parentPath });
        } else {
            editor.deleteBackward(...args);
        }
    } */

    return editor;
}

