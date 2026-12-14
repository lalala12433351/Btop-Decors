import type { ConsultationFormData, FormErrors } from "@/types/consultation";
import { PROPERTY_TYPES, ROOMS, TIMELINES, TRADE_PROJECT_TYPES } from "@/lib/form-options";
import TextField from "@/components/ui/TextField";
import SelectField from "@/components/ui/SelectField";
import ChoiceChip from "@/components/ui/ChoiceChip";
import FieldLabel from "@/components/ui/FieldLabel";
import FieldError from "@/components/ui/FieldError";

type StepProjectDetailsProps = {
  data: ConsultationFormData;
  errors: FormErrors;
  onChange: <K extends keyof ConsultationFormData>(field: K, value: ConsultationFormData[K]) => void;
  onBlur: (field: keyof ConsultationFormData) => void;
};

/** Step 2: the home or studio, what is needed, and the timeline. */
export default function StepProjectDetails({ data, errors, onChange, onBlur }: StepProjectDetailsProps) {
  const isDesigner = data.audience === "designer";
  const needOptions = isDesigner ? TRADE_PROJECT_TYPES : ROOMS;

  const toggleNeed = (need: string) => {
    const needs = data.needs.includes(need) ? data.needs.filter((n) => n !== need) : [...data.needs, need];
    onChange("needs", needs);
    onBlur("needs");
  };

  return (
    <div className="space-y-5">
      {isDesigner ? (
        <TextField
          id="studio"
          label="Studio name"
          required
          autoComplete="organization"
          placeholder="Studio name"
          value={data.studio}
          error={errors.studio}
          onChange={(e) => onChange("studio", e.target.value)}
          onBlur={() => onBlur("studio")}
        />
      ) : (
        <SelectField
          id="propertyType"
          label="Property type"
          placeholder="Select type"
          options={PROPERTY_TYPES}
          value={data.propertyType}
          error={errors.propertyType}
          required
          onChange={(value) => onChange("propertyType", value)}
          onBlur={() => onBlur("propertyType")}
        />
      )}

      <fieldset aria-describedby={errors.needs ? "needs-error" : undefined}>
        <legend className="contents">
          <FieldLabel as="span" required>
            {isDesigner ? "Projects you work on" : "What do you need?"}
          </FieldLabel>
        </legend>
        <div className="flex flex-wrap gap-2">
          {needOptions.map((option) => (
            <ChoiceChip
              key={option.value}
              label={option.label}
              selected={data.needs.includes(option.value)}
              onToggle={() => toggleNeed(option.value)}
            />
          ))}
        </div>
        <FieldError id="needs-error" message={errors.needs} />
      </fieldset>

      <SelectField
        id="timeline"
        label={isDesigner ? "When does your next project start?" : "When do you want to start?"}
        placeholder="Select timeline"
        options={TIMELINES}
        value={data.timeline}
        error={errors.timeline}
        required
        onChange={(value) => onChange("timeline", value)}
        onBlur={() => onBlur("timeline")}
      />
    </div>
  );
}
