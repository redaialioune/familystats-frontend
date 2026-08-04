import type { HTMLInputTypeAttribute } from "react";

export type ModalInput = {
  type: "input";
  input: HTMLInputTypeAttribute;
  placeholder?: string;
  regex?: RegExp;
};

export type ModalSlider = {
  type: "slider"
  name: string;
  min: number;
  max: number;
}

export type ModalElementLeaf =
  "input" |
  "slider"

export type ModalElementTypes = 
  ModalInput |
  ModalSlider;

export type ModalElementBase<T extends { type: ModalElementLeaf }> = {
  type: ModalElementLeaf;
  id: string;
  description: string;
} & T;

export type ModalElement = ModalElementBase<ModalElementTypes>;
export type ModalErrorMessage = {
  id: string;
  message: string;
}

export type ModalOptions = {
  title: string;
  content: ModalElement[];
  errorMessages: ModalErrorMessage[];
};

export class ModalBuilder {
  private title: string;
  private content: ModalElement[];
  private errorMessages: ModalErrorMessage[];

  // CONTENT //
  public addTextInput(id: string, description: string, placeholder: string, regexp?: RegExp): ModalBuilder {
    this.content.push({
      type: "input",
      description: description,
      id: id,
      input: "text",
      placeholder: `${placeholder}...`,
      regex: regexp
    });
    return this;
  }

  public addDateInput(id: string, description: string): ModalBuilder {
    this.content.push({
      type: "input",
      description: description,
      id: id,
      input: "date",
    });
    return this;
  }

  public addSlider(id: string, description: string, name: string, min: number, max: number): ModalBuilder {
    this.content.push({
      type: "slider",
      description: description,
      id: id,
      name: name,
      min: min,
      max: max
    });
    return this;
  }
  //        //

  public addErrorMessage(id: string, data: string) {
    this.errorMessages.push({
      id: id,
      message: data
    });
  }

  public get(): ModalOptions {
    return {
      title: this.title,
      content: this.content,
      errorMessages: this.errorMessages
    };
  }
  
  public constructor(title: string) {
    this.title = title;
    this.content = [];
    this.errorMessages = [];
  }
}