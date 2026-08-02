import type { HTMLInputTypeAttribute } from "react";

export type ModalInput = {
  type: "input";
  id: string;
  description: string;
  inputType: HTMLInputTypeAttribute;
  placeholder?: string;
  regex?: RegExp;
};

export type ModalErrorMessage = {
  id: string;
  message: string;
}

export type ModalElement = ModalInput;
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
      id: id,
      placeholder: `${placeholder}...`,
      description: description,
      inputType: "text",
      regex: regexp
    });
    return this;
  }

  public addDateInput(id: string, description: string): ModalBuilder {
    this.content.push({
      type: "input",
      id: id,
      description: description,
      inputType: "date"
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