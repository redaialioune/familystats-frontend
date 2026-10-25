import type { HTMLInputTypeAttribute } from "react";

export type ModalInput = {
  type: "input";
  input: HTMLInputTypeAttribute;
  defaultValue?: string;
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
  public addTextInput(id: string, description: string, placeholder: string, defaultValue?: string, regexp?: RegExp): ModalBuilder {
    this.data.content.push({
      id: id,
      description: description,
      placeholder: `${placeholder}...`,
      defaultValue: defaultValue,
      type: "input",
      input: "text",
      regex: regexp
    });
    
    return this;
  }

  public addNumberInput(id: string, description: string, defaultValue?: number): ModalBuilder {
    this.data.content.push({
      id: id,
      defaultValue: defaultValue?.toString(),
      description: description,
      type: "input",
      input: "number"
    })

    return this;
  }

  public addDateInput(id: string, description: string): ModalBuilder {
    this.data.content.push({
      type: "input",
      description: description,
      id: id,
      input: "date",
    });

    return this;
  }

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