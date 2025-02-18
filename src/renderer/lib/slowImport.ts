import { ComponentType, ElementType } from "react";

export default async function slowImport(promise: {
  default: ComponentType<React.ElementType>;
}): Promise<{ default: ComponentType<ElementType> }> {
  return new Promise((resolve) => setTimeout(resolve, 500)).then(() =>  promise);
}
