export class ErrorManager {
  private static globalErrors: Record<string, ErrorManager>;
  private errors: Record<string, (string | null)>;
  
  // STATIC METHODS //
  static getClass(name: string): ErrorManager {
    if (this.globalErrors[name] === undefined) {
      this.globalErrors[name] = new ErrorManager();
    }

    return this.globalErrors[name];
  }

  // DYNAMIC METHODS //
  public getCurrent(): string {
    const data = Object.values(this.errors).find(x => x !== null);
    return data ? `ⓘ ${data}` : "";
  }

  public hasErrors(): boolean {
    return Object.values(this.errors).some(x => x !== null);
  }
  
  public set(id: string, error: string) {
    this.errors[id] = error;
  }

  public remove(id: string) {
    this.errors[id] = null;
  }

  public reset() {
    this.errors = {};
  }

  public removeAll() {
    for (const key of Object.keys(this.errors)) {
      this.errors[key] = null;
    }
  }

  constructor() {
    this.errors = {};
  }
}