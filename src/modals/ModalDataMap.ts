export class ModalDataMap extends Map<string, unknown> {
  public override get<T>(key: string): T {
    return super.get(key) as T;
  }
}