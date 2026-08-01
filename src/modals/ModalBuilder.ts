import type { HTMLInputTypeAttribute } from "react";

export type ModalInput = {
  type: "input";
  id: string;
  placeholder: string;
  description: string;
  inputType?: HTMLInputTypeAttribute;
};

export type ModalElement = ModalInput;
export type ModalOptions = {
  title: string;
  content: ModalElement[];
};

export class ModalBuilder {
  private title: string;
  private content: ModalElement[];

  public addInput(id: string, placeholder: string, description: string, type?: HTMLInputTypeAttribute, addEllipsis: boolean = true): ModalBuilder {
    if (addEllipsis) {
      placeholder = `${placeholder}...`;
    }

    this.content.push({
      type: "input",
      id: id,
      placeholder: placeholder,
      description: description,
      inputType: type
    });

    return this;
  }

  public get(): ModalOptions {
    return {
      title: this.title,
      content: this.content
    };
  }
  
  public constructor(title: string) {
    this.title = title;
    this.content = [];
  }
}