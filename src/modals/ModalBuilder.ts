import type { HTMLInputTypeAttribute } from "react";

export type ModalInput = {
  type: "input";
  input: HTMLInputTypeAttribute;
  defaultValue?: string;
  placeholder: string;
};

export type ModalSlider = {
  type: "slider";
  name: string;
  min: number;
  max: number;
}

export type ModalTextArea = {
  type: "textarea";
  placeholder: string;
}

export type ModalElementLeaf =
  "input" |
  "slider" |
  "textarea";

export type ModalElementTypes = 
  ModalInput |
  ModalSlider |
  ModalTextArea;

export type ModalElementBase<T extends { type: ModalElementLeaf }> = {
  type: ModalElementLeaf;
  id: string;
  description: string;
  name: string;
} & T;

export type ModalElement = ModalElementBase<ModalElementTypes>;
export type ModalErrorMessage = {
  id: string;
  message: string;
}

export class ModalData {
  public title: string;
  public content: ModalElement[];
  public errorMessages: ModalErrorMessage[];

  public getErrorMessage(id: string): string {
    const error = this.errorMessages.find(x => x.id == id);
    if (!error) {
      return `Element with the id of '${id}' has an error.`;
    }

    return error.message;
  }

  constructor(title: string, content: ModalElement[], errorMessages: ModalErrorMessage[]) {
    this.title = title;
    this.content = content;
    this.errorMessages = errorMessages;
  }
};

export class ModalBuilder {
  private data: ModalData;

  public addTextInput(id: string, name: string, description: string, defaultValue?: string): ModalBuilder {
    this.data.content.push({
      id: id,
      type: "input",
      name: name,
      input: "text",
      description: description,
      placeholder: `${name}...`,
      defaultValue: defaultValue
    });
    
    return this;
  }

  public addNumberInput(id: string, name: string, description: string, placeholder?: string, defaultValue?: number): ModalBuilder {
    this.data.content.push({
      id: id,
      type: "input",
      input: "number",
      name: name,
      description: description,
      placeholder: `${placeholder}...`,
      defaultValue: defaultValue?.toString(),
    });

    return this;
  }

  public addDateInput(id: string, name: string, description: string): ModalBuilder {
    this.data.content.push({
      id: id,
      description: description,
      name: name,
      type: "input",
      input: "date",
      placeholder: ""
    });

    return this;
  }

  public addTextArea(id: string, name: string, description: string): ModalBuilder {
    this.data.content.push({
      id: id,
      type: "textarea",
      name: name,
      description: description,
      placeholder: `${name}...`
    });

    return this;
  }

  public addErrorMessage(id: string, data: string) {
    this.data.errorMessages.push({
      id: id,
      message: data
    });
  }

  public get(): ModalData {
    return this.data;
  }
  
  public constructor(title: string) {
    this.data = new ModalData(title, [], []);
  }
}