import { CheckIcon } from "@/components/icons";

export default function FormHighlights({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-2 text-[14px] font-medium text-primary">
          <CheckIcon className="size-4" />
          {item}
        </li>
      ))}
    </ul>
  );
}
