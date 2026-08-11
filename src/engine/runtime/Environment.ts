export class Environment {
  private lexicalRecord: Map<string, { value: any, isConst: boolean }> = new Map();
  private variableRecord: Map<string, any> = new Map();
  public parent: Environment | null;
  public id: string;

  constructor(parent: Environment | null = null) {
    this.parent = parent;
    this.id = `env-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
  }

  public defineLexical(name: string, value: any, isConst: boolean = false) {
    if (this.lexicalRecord.has(name)) {
      throw new Error(`Identifier '${name}' has already been declared`);
    }
    this.lexicalRecord.set(name, { value, isConst });
  }

  public defineVariable(name: string, value: any) {
    this.variableRecord.set(name, value);
  }

  public assign(name: string, value: any): boolean {
    if (this.lexicalRecord.has(name)) {
      const record = this.lexicalRecord.get(name)!;
      if (record.isConst) throw new Error(`Assignment to constant variable '${name}'`);
      record.value = value;
      return true;
    }

    if (this.variableRecord.has(name)) {
      this.variableRecord.set(name, value);
      return true;
    }

    if (this.parent) {
      return this.parent.assign(name, value);
    }

    return false;
  }

  public lookup(name: string): any {
    if (this.lexicalRecord.has(name)) {
      return this.lexicalRecord.get(name)!.value;
    }

    if (this.variableRecord.has(name)) {
      return this.variableRecord.get(name);
    }

    if (this.parent) {
      return this.parent.lookup(name);
    }

    return undefined; // In strict mode this should throw ReferenceError
  }

  public has(name: string): boolean {
    if (this.lexicalRecord.has(name) || this.variableRecord.has(name)) {
      return true;
    }
    return this.parent ? this.parent.has(name) : false;
  }

  public getRecord(): Record<string, any> {
    const obj: Record<string, any> = {};
    this.variableRecord.forEach((value, key) => {
      obj[key] = value;
    });
    this.lexicalRecord.forEach((record, key) => {
      obj[key] = record.value;
    });
    return obj;
  }
}
