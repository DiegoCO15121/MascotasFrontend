export class Email {
  constructor(public value: string) {
    if (!value.includes("@")) {
      throw new Error("Invalid email");
    }
  }
}
