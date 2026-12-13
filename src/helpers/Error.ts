export class ErrorManager {
  private static globalErrors: Record<string, ErrorManager> = {};
  private errors: Map<string, string>;
  
  // STATIC METHODS //
  static getClass(name: string): ErrorManager {
    if (this.globalErrors[name] === undefined) {
      this.globalErrors[name] = new ErrorManager();
    }

    return this.globalErrors[name];
  }

  static reset(name: string) {
    this.getClass(name).errors = new Map();
  }

  // DYNAMIC METHODS //
  public getCurrent(): string {
    const data = Object.values(this.errors).find(x => x !== null);
    return data ? `ⓘ ${data}` : "";
  }

  public hasErrors(): boolean {
    return Object.values(this.errors).some(x => x !== null);
  }

  public hasErrorsForId(id: string): boolean {
    return this.errors.has(id);
  }
  
  public set(id: string, error: string) {
    this.errors.set(id, error);
  }

  public remove(id: string) {
    this.errors.delete(id);
  }

  constructor() {
    this.errors = new Map();
  }
}