import {
  COMBOBOX_DEFAULTS,
  connect,
  createComboboxCollection,
  filterComboboxItems,
  machine,
} from "@haekii-studio/ui-core/combobox";
import type { Contract } from "@haekii-studio/ui-styles/contract";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId, useMemo, useState } from "react";

type ComboboxContract = Contract["combobox"];

/** 보기 하나. */
export interface ComboboxOption {
  value: string;
  label: string;
  disabled?: boolean;
}

/** 콤보박스 속성. 이 인터페이스에 직접 적은 속성이 문서 속성 표가 된다. */
export interface ComboboxProps {
  /** 보기 목록 */
  options: ComboboxOption[];
  /** 입력의 이름(aria-label) */
  label: string;
  /** 고른 값. 주면 바깥에서 다루고(제어), 없으면 컴포넌트가 기억한다 */
  value?: string | null;
  /** 처음 고른 값 */
  defaultValue?: string | null;
  /** 고른 값이 바뀔 때 */
  onValueChange?: (value: string | null) => void;
  /** 입력이 비었을 때 보일 플레이스홀더 */
  placeholder?: string;
  /** 폼으로 제출할 때의 이름 */
  name?: string;
  /**
   * 스타일
   * @default "outlined"
   */
  variant?: ComboboxContract["variant"];
  /**
   * 크기
   * @default "m"
   */
  size?: ComboboxContract["size"];
  /** 비활성 */
  disabled?: boolean;
}

/**
 * 콤보박스. 입력하며 목록을 좁혀 고르는 자동완성이다. 웹 컴포넌트와 같은 마크업(.hkui-combobox)을 그리고,
 * 키보드 이동·강조·열고 닫기·ARIA 연결은 `@haekii-studio/ui-core`의 Zag.js 콤보박스 기계가, 생김새는 디자인 시스템 CSS가 맡는다.
 * 폼 이름이 있으면 고른 값을 숨은 입력으로 제출한다.
 */
export function Combobox({
  options,
  label,
  value,
  defaultValue,
  onValueChange,
  placeholder,
  name,
  variant,
  size,
  disabled = false,
}: ComboboxProps) {
  const id = useId();
  // 입력한 글자로 목록을 좁힌다. 비면 전부 보인다.
  const [query, setQuery] = useState("");
  const visible = useMemo(() => filterComboboxItems(options, query), [options, query]);
  const collection = useMemo(() => createComboboxCollection(visible), [visible]);

  const service = useMachine(machine, {
    ...COMBOBOX_DEFAULTS,
    id,
    collection,
    placeholder,
    disabled,
    ...(value !== undefined
      ? { value: value ? [value] : [] }
      : { defaultValue: defaultValue ? [defaultValue] : [] }),
    onInputValueChange: ({ inputValue }) => setQuery(inputValue),
    onValueChange: ({ value: next }) => onValueChange?.(next[0] ?? null),
  });
  const api = connect(service, normalizeProps);

  return (
    <div {...api.getRootProps()} className="hkui-combobox" data-variant={variant} data-size={size}>
      <div {...api.getControlProps()} className="hkui-combobox-control">
        {/* 보이는 label 요소를 두지 않으므로 이름은 aria-label로 준다. */}
        <input
          {...api.getInputProps()}
          className="hkui-combobox-input"
          aria-label={label}
          aria-labelledby={undefined}
        />
        <button
          {...api.getTriggerProps()}
          className="hkui-combobox-trigger"
          aria-label={api.open ? "목록 닫기" : "목록 열기"}
        />
        {name && <input type="hidden" name={name} value={api.value[0] ?? ""} />}
      </div>
      {/* 목록을 뿌리 요소 안에 두어 크기 변수(--_height 등)를 그대로 물려받게 한다. */}
      <div {...api.getPositionerProps()} className="hkui-combobox-positioner">
        <ul {...api.getContentProps()} className="hkui-combobox-content">
          {visible.length ? (
            visible.map((item) => (
              <li
                key={item.value}
                {...api.getItemProps({ item })}
                className="hkui-combobox-item"
                data-value={item.value}
              >
                {item.label}
              </li>
            ))
          ) : (
            <li className="hkui-combobox-empty" role="presentation">
              맞는 항목이 없습니다
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
