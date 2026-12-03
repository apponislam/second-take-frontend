import { ChevronDown } from "lucide-react";

export interface SelectOption {
  label: string;
  value: string;
}

export const SelectField = ({
  label,
  value,
  options,
  onChange,
  minWidthClass = "min-w-[130px]",
}: {
  label: string;
  value: string;
  options: (string | SelectOption)[];
  onChange: (value: string) => void;
  minWidthClass?: string;
}) => {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-sans text-[11px] font-medium text-[#6B645C]">
        {label}
      </span>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`h-9 ${minWidthClass} appearance-none rounded-[6px] border border-[#DED6C9] bg-[#FAF8F4] pr-8 pl-3 font-sans text-[13px] text-foreground outline-none focus:border-[#A63D2F]`}
        >
          {options.map((option) => {
            const optValue = typeof option === "string" ? option : option.value;
            const optLabel = typeof option === "string" ? option : option.label;
            return (
              <option key={optValue} value={optValue}>
                {optLabel}
              </option>
            );
          })}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 size-3.5 -translate-y-1/2 text-[#6B645C]" />
      </div>
    </label>
  );
};

export default SelectField;
