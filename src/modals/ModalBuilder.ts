import type { HTMLInputTypeAttribute } from "react";

export type ModalInput = {
  type: "input";
  input: HTMLInputTypeAttribute;
  defaultValue?: string;
  placeholder?: string;
  regex?: RegExp;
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

  // CONTENT //
  public addTextInput(id: string, description: string, placeholder: string, regexp?: RegExp, defaultValue?: string): ModalBuilder {
    this.data.content.push({
      id: id,
      type: "input",
      input: "text",
      description: description,
      placeholder: `${placeholder}...`,
      defaultValue: defaultValue,
      regex: regexp
    });
    
    return this;
  }

  public addNumberInput(id: string, description: string, placeholder?: string, defaultValue?: number): ModalBuilder {
    this.data.content.push({
      id: id,
      type: "input",
      input: "number",
      description: description,
      placeholder: `${placeholder}...`,
      defaultValue: defaultValue?.toString(),
    });

    return this;
  }

  public addDateInput(id: string, description: string): ModalBuilder {
    this.data.content.push({
      id: id,
      description: description,
      type: "input",
      input: "date",
    });

    return this;
  }

  public addTextArea(id: string, description: string, placeholder: string): ModalBuilder {
    this.data.content.push({
      id: id,
      type: "textarea",
      description: description,
      placeholder: placeholder
    });

    return this;
  }

  // TODO: remove modal slider behaviour
  // TODO: make results a Map<string, unknown> instead
  public addSlider(id: string, description: string, name: string, min: number, max: number): ModalBuilder {
    this.data.content.push({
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