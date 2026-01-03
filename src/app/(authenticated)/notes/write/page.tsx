"use client";

import { useState } from "react";
import { createEditor, Descendant } from "slate";
import { Slate, Editable, withReact } from "slate-react";

const initialValue: Descendant[] = [
    {
        type: "paragraph",
        children: [{ text: "A line of text in a paragraph." }],
    },
];

export default function WritePage() {

    const editor = useState(() => withReact(createEditor()));

    const [noteContent, setNoteContent] = useState<Descendant[]>(initialValue);

    return (
        <Slate
            editor={editor[0]}
            initialValue={initialValue}
            onChange={value => setNoteContent(value)}
        >
            <Editable />
        </Slate>
    );
}