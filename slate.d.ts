// TypeScript users only add this code
import { BaseEditor, Descendant } from 'slate'
import { ReactEditor } from 'slate-react'

export type CustomText = {
  text: string,
  bold?: true,
  italic?: true,
  underline?: true,
  strikethrough?: true
};

export type CustomElement = { 
  type: 'paragraph'; 
  children: CustomText[] 
};

export type CodeElement = { 
  type: 'code'; 
  children: CustomText[] 
};

export type BlockQuoteElement = { 
  type: 'blockquote'; 
  children: CustomText[] 
};

export type LinkElement = {
  type: 'link';
  url: string;
  children: CustomText[]
}

export type ImageElement = {
  type: 'image';
  src: string;
  alt: string;
  children: CustomText[];
}

declare module 'slate' {
  interface CustomTypes {
    Editor: BaseEditor & ReactEditor
    Element: CustomElement | CodeElement | BlockQuoteElement | LinkElement | ImageElement
    Text: CustomText
  }
}