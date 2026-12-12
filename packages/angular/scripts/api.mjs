// 사이트 속성 표가 읽는 dist/api.json을 만든다. 손으로 적지 않고 디렉티브·컴포넌트 소스의 input()·model()·output()에서 읽는다.
//   - 이름·설명·기본값: input()으로 만든 필드와 그 JSDoc(@default)
//   - 값: 필드를 불렀을 때 돌려주는 타입(디자인 시스템 계약의 유니온이면 값 목록이 된다)
import { mkdirSync, writeFileSync } from "node:fs";
import ts from "typescript";

const DIRECTIVES = [
  { name: "RbuiButton", file: "src/button/button.ts" },
  { name: "RbuiSegmentedControl", file: "src/segmented-control/segmented-control.ts" },
  { name: "RbuiSelect", file: "src/select/select.ts" },
  { name: "RbuiCombobox", file: "src/combobox/combobox.ts" },
  { name: "RbuiPopover", file: "src/popover/popover.ts" },
  { name: "RbuiDrawer", file: "src/drawer/drawer.ts" },
  { name: "RbuiBottomSheet", file: "src/bottom-sheet/bottom-sheet.ts" },
  { name: "RbuiTextField", file: "src/text-field/text-field.ts" },
  { name: "RbuiTextFieldControl", file: "src/text-field/text-field.ts" },
  { name: "RbuiCheckbox", file: "src/checkbox/checkbox.ts" },
  { name: "RbuiSwitch", file: "src/switch/switch.ts" },
  { name: "RbuiRadioGroup", file: "src/radio-group/radio-group.ts" },
  { name: "RbuiModalDialog", file: "src/modal-dialog/modal-dialog.ts" },
  { name: "RbuiAlertDialog", file: "src/alert-dialog/alert-dialog.ts" },
  { name: "RbuiDropdownMenu", file: "src/dropdown-menu/dropdown-menu.ts" },
  { name: "RbuiTooltip", file: "src/tooltip/tooltip.ts" },
  { name: "RbuiSpinner", file: "src/spinner/spinner.ts" },
  { name: "RbuiProgressBar", file: "src/progress-bar/progress-bar.ts" },
  { name: "RbuiSkeleton", file: "src/skeleton/skeleton.ts" },
  { name: "RbuiToaster", file: "src/toast/toast.ts" },
  { name: "RbuiCallout", file: "src/callout/callout.ts" },
  { name: "RbuiCard", file: "src/card/card.ts" },
  { name: "RbuiBadge", file: "src/badge/badge.ts" },
  { name: "RbuiDivider", file: "src/divider/divider.ts" },
  { name: "RbuiAvatar", file: "src/avatar/avatar.ts" },
  { name: "RbuiAvatarGroup", file: "src/avatar/avatar.ts" },
  { name: "RbuiTextarea", file: "src/textarea/textarea.ts" },
  { name: "RbuiField", file: "src/field/field.ts" },
  { name: "RbuiFieldGroup", file: "src/field/field.ts" },
  { name: "RbuiSidebarNavigation", file: "src/sidebar-navigation/sidebar-navigation.ts" },
  { name: "RbuiBreadcrumb", file: "src/breadcrumb/breadcrumb.ts" },
  { name: "RbuiTable", file: "src/table/table.ts" },
  { name: "RbuiTabs", file: "src/tabs/tabs.ts" },
  { name: "RbuiTabsTab", file: "src/tabs/tabs.ts" },
  { name: "RbuiTabsPanel", file: "src/tabs/tabs.ts" },
  { name: "RbuiDatePicker", file: "src/date-picker/date-picker.ts" },
  { name: "RbuiEmptyState", file: "src/empty-state/empty-state.ts" },
];

const program = ts.createProgram(
  DIRECTIVES.map((directive) => directive.file),
  {
    strict: true,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    target: ts.ScriptTarget.ES2022,
  },
);
const checker = program.getTypeChecker();

// input()·input.required()·model()로 만든 필드가 바깥에서 주는 값이고, output()으로 만든 필드가 바깥에 알리는 이벤트다.
const isInputCall = (node) =>
  node &&
  ts.isCallExpression(node) &&
  ["input", "input.required", "model"].includes(node.expression.getText());
const isOutputCall = (node) =>
  node && ts.isCallExpression(node) && node.expression.getText() === "output";

function readDirective(file, className) {
  const source = program.getSourceFile(file);
  const declaration = source.statements.find(
    (node) => ts.isClassDeclaration(node) && node.name?.text === className,
  );
  if (!declaration) throw new Error(`${file}에 ${className}이 없습니다.`);
  const selector = declaration.modifiers
    ?.find(ts.isDecorator)
    ?.getText(source)
    .match(/selector:\s*"([^"]+)"/)?.[1];
  const inputs = declaration.members
    .filter(
      (member) =>
        ts.isPropertyDeclaration(member) &&
        (isInputCall(member.initializer) || isOutputCall(member.initializer)),
    )
    .map((member) => {
      const symbol = checker.getSymbolAtLocation(member.name);
      const description = ts.displayPartsToString(symbol.getDocumentationComment(checker)) || null;
      // 이벤트는 템플릿에 쓰는 모양 그대로 (이름)으로 적고, 형식은 보내는 값의 형식이다.
      if (isOutputCall(member.initializer))
        return {
          name: `(${member.name.getText(source)})`,
          type: member.initializer.typeArguments?.[0]?.getText(source) ?? "void",
          default: null,
          description,
        };
      const signal = checker.getTypeOfSymbolAtLocation(symbol, member);
      const [call] = checker.getSignaturesOfType(signal, ts.SignatureKind.Call);
      const type = checker.getNonNullableType(call.getReturnType());
      const defaultTag = symbol.getJsDocTags(checker).find((tag) => tag.name === "default");
      return {
        name: member.name.getText(source),
        type: checker.typeToString(type),
        default: defaultTag ? ts.displayPartsToString(defaultTag.text) : null,
        description,
      };
    });
  return { name: className, selector: selector ?? null, props: inputs };
}

const api = DIRECTIVES.map(({ name, file }) => readDirective(file, name));
mkdirSync("dist", { recursive: true });
writeFileSync("dist/api.json", `${JSON.stringify(api, null, 2)}\n`);
console.log(`dist/api.json: 디렉티브 ${api.length}개`);
