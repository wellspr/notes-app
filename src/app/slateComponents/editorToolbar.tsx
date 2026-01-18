import "./editorToolbar.scss";
import { EditorControls } from "@/lib/slate";
import { Editor, Element } from "slate";
import { ImBold, ImItalic, ImStrikethrough, ImUnderline, ImClearFormatting } from "react-icons/im";
import { VscCode } from "react-icons/vsc";
import { BsBlockquoteLeft } from "react-icons/bs";
import { Dispatch, SetStateAction, useCallback, useEffect, useState } from "react";
import { MdImage, MdLinkOff, MdOutlineAddLink } from "react-icons/md";
import { LinkElement } from "../../../slate";
import { ReactEditor } from "slate-react";

export const EditorToolbar = ({ editor }: { editor: Editor }) => {

    const [isLinkInputVisible, setLinkInputVisible] = useState(false);
    const [isImageInputVisible, setImageInputVisible] = useState(false);

    return (
        <div className="editor-toolbar">
            <button
                className="icon code-icon"
                onMouseDown={event => {
                    event.preventDefault();
                    EditorControls.toggleCodeBlock(editor);
                }}
            >
                <VscCode />
            </button>
            <button
                className="icon blockquote-icon"
                onMouseDown={event => {
                    event.preventDefault();
                    EditorControls.toggleBlockquote(editor);
                }}
            >
                <BsBlockquoteLeft />
            </button>
            <button
                className="icon bold-icon"
                onMouseDown={event => {
                    event.preventDefault();
                    EditorControls.toggleBold(editor);
                }}
            >
                <ImBold />
            </button>
            <button
                className="icon italic-icon"
                onMouseDown={event => {
                    event.preventDefault();
                    EditorControls.toggleItalic(editor);
                }}
            >
                <ImItalic />
            </button>
            <button
                className="icon underline-icon"
                onMouseDown={event => {
                    event.preventDefault();
                    EditorControls.toggleUnderline(editor);
                }}
            >
                <ImUnderline />
            </button>
            <button
                className="icon strikethrough-icon"
                onMouseDown={event => {
                    event.preventDefault();
                    EditorControls.toggleStrikethrough(editor);
                }}
            >
                <ImStrikethrough />
            </button>
            <button
                className="icon clear-formatting-icon"
                onMouseDown={event => {
                    event.preventDefault();
                    EditorControls.clearFormatting(editor);
                }}
            >
                <ImClearFormatting />
            </button>
            <button
                className="icon link-icon"
                onMouseDown={event => {
                    event.preventDefault();
                    setLinkInputVisible(!isLinkInputVisible);
                }}
            >
                <MdOutlineAddLink />
            </button>
            <button
                className="icon remove-link-icon"
                onMouseDown={event => {
                    event.preventDefault();
                    EditorControls.removeLink(editor);
                }}
            >
                <MdLinkOff />
            </button>
            <button 
                className="icon add-image-icon"
                onMouseDown={event => {
                    event.preventDefault();
                    setImageInputVisible(!isImageInputVisible);
                }}
            >
                <MdImage />
            </button>


            <LinkInput editor={editor} isVisible={isLinkInputVisible} setVisible={setLinkInputVisible} />

            <ImageInput editor={editor} isVisible={isImageInputVisible} setVisible={setImageInputVisible} />

        </div>
    );
};


const LinkInput = ({ 
    editor, 
    isVisible, 
    setVisible 
}: { 
    editor: Editor, 
    isVisible: boolean, 
    setVisible: Dispatch<SetStateAction<boolean>> 
}) => {

    const [url, setUrl] = useState("");
    const [text, setText] = useState("");

    useEffect(() => {
        if (!isVisible) {
            setText("");
            setUrl("");
        } else {
            const [start, end] = Editor.edges(editor, editor.selection!);

            const nodes = Editor.nodes(editor, {
                at: start,
                match: n => Element.isElement(n) && n.type === "link",
            });

            const [match] = nodes;

            if (match) {
                const link = match[0] as LinkElement;
                const text = link.children[0].text;
                setUrl(link.url);
                setText(text);
            } else {
                const text = Editor.string(editor, editor.selection!);
                setText(text);

                try {
                    const text = Editor.string(editor, editor.selection!);
                    new URL(text);
                    setUrl(text);
                } catch (err) {
                    console.log(err);
                }
            }
        }
    }, [isVisible]);

    const createLink = useCallback(() => {
        EditorControls.createLink(editor, url, text);
        setText("");
        setUrl("");
        setVisible(false);
        ReactEditor.focus(editor);
    }, [url, text]);

    if (!isVisible) return null;

    return (
        <div className="slate-input-overlay">
            <div className="slate-input">
                <div className="input-group">
                    <label htmlFor="linkUrl">Url</label>
                    <input id="linkUrl" type="url" value={url} onChange={event => setUrl(event.target.value)} />
                </div>

                <div className="input-group">
                    <label htmlFor="textUrl">Text</label>
                    <input id="textUrl" type="text" value={text} onChange={event => setText(event.target.value)} />
                </div>

                <div className="buttons-group">
                    <button className="button" onClick={createLink}>Ok</button>
                    <button className="button" onClick={() => setVisible(false)}>Cancel</button>
                </div>
            </div>
        </div>
    );
};

const ImageInput = ({ 
    editor, 
    isVisible, 
    setVisible 
}: {
    editor: Editor,
    isVisible: boolean, 
    setVisible: Dispatch<SetStateAction<boolean>>
}) => {

    const [src, setSrc] = useState<string>("");
    const [alt, setAlt] = useState<string>("");

    const addImage = useCallback(() => {
        console.log(src, alt);
        EditorControls.addImage(editor, src, alt);
        setSrc("");
        setAlt("");
        setVisible(false);
        ReactEditor.focus(editor);
    }, [src, alt]);

    if (!isVisible) return null;

    return (
        <div className="slate-input-overlay">
            <div className="slate-input">
                <div className="input-group">
                    <label htmlFor="src-input">Image Url</label>
                    <input id="src-input" type="url" value={src} onChange={event => setSrc(event.target.value)}/>
                </div>
                <div className="input-group">
                    <label htmlFor="alt-input">Alt Text</label>
                    <input id="alt-input" type="text" value={alt} onChange={event => setAlt(event.target.value)} />
                </div>
                <div className="buttons-group">
                    <button className="button" onClick={addImage}>Ok</button>
                    <button className="button" onClick={() => setVisible(false)}>Cancel</button>
                </div>
            </div>
        </div>
    );
};