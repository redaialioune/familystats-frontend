export type ModalOptions = {
  title: string
};

export class ModalBuilder {
  private title: string;

  public get(): ModalOptions {
    return {
      title: this.title
    };
  }
  
  public constructor(title: string) {
    this.title = title;
  }
}