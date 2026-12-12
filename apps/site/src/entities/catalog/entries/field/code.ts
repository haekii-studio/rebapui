// 미리보기에 놓인 폼 필드 예시를 구현마다 옮겨 쓸 코드로 바꾼다.
import type { Values } from "../../model/sandbox";
import type { Impl } from "../../model/types";
import { FIELD_OPTIONS, fieldItems, type FieldItem, type FieldValues } from "./sandbox";

const indent = (text: string, depth = 1) =>
  text
    .split("\n")
    .map((line) => `${"  ".repeat(depth)}${line}`)
    .join("\n");

/** 필드에 붙는 속성. 기본값(세로)은 적지 않되, 펼쳐 비교하는 배치는 늘 적는다. */
function fieldAttributes(field: FieldItem, spread: string | null) {
  const attrs = [`label="${field.label}"`, `description="${field.description}"`];
  if (field.error) attrs.push(`error="${field.error}"`);
  if (field.required) attrs.push("required");
  if (field.disabled) attrs.push("disabled");
  if (spread === "orientation" || field.orientation !== "vertical")
    attrs.push(`orientation="${field.orientation}"`);
  return attrs.join(" ");
}

function control(field: FieldItem, impl: Impl) {
  const name = `name="${field.name}"`;
  const placeholder = field.placeholder ? ` placeholder="${field.placeholder}"` : "";
  if (field.control === "select") {
    const options = FIELD_OPTIONS.map(
      (option) => `  <option value="${option.value}">${option.label}</option>`,
    ).join("\n");
    if (impl === "react") return `<Select ${name}>\n${options}\n</Select>`;
    if (impl === "angular") return `<select rbuiSelect ${name}>\n${options}\n</select>`;
    return `<rbui-select>\n  <select ${name}>\n${indent(options)}\n  </select>\n</rbui-select>`;
  }
  if (field.control === "textarea") {
    if (impl === "react") return `<Textarea ${name} />`;
    if (impl === "angular") return `<textarea rbuiTextarea ${name}></textarea>`;
    return `<rbui-textarea>\n  <textarea ${name}></textarea>\n</rbui-textarea>`;
  }
  if (impl === "react") return `<TextField ${name}${placeholder} />`;
  if (impl === "angular") return `<input rbuiTextField ${name}${placeholder} />`;
  return `<rbui-text-field>\n  <input ${name}${placeholder} />\n</rbui-text-field>`;
}

function fieldBlock(field: FieldItem, impl: Impl, spread: string | null) {
  const attrs = fieldAttributes(field, spread);
  const body = indent(control(field, impl));
  if (impl === "react") return `<Field ${attrs}>\n${body}\n</Field>`;
  if (impl === "angular") return `<div rbuiField ${attrs}>\n${body}\n</div>`;
  return `<rbui-field ${attrs}>\n${body}\n</rbui-field>`;
}

function block(item: FieldValues, impl: Impl, spread: string | null) {
  const fields = fieldItems(item).map((field) => fieldBlock(field, impl, spread));
  if (!item.group) return fields[0];
  const body = indent(fields.join("\n"));
  if (impl === "react") return `<FieldGroup>\n${body}\n</FieldGroup>`;
  if (impl === "angular") return `<div rbuiFieldGroup>\n${body}\n</div>`;
  return `<rbui-field-group>\n${body}\n</rbui-field-group>`;
}

export const fieldCode = (items: Values[], impl: Impl, spread: string | null) =>
  items.map((item) => block(item as unknown as FieldValues, impl, spread)).join("\n\n");
