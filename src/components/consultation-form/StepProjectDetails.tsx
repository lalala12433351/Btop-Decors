import type { ConsultationFormData, FormErrors } from "@/types/consultation";
import { PROPERTY_TYPES, ROOMS, TIMELINES } from "@/lib/form-options";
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

/** Step 2: property type, rooms and timeline. */
export default function StepProjectDetails({ data, errors, onChange, onBlur }: StepProjectDetailsProps) {
  const toggleRoom = (room: string) => {
    const rooms = data.rooms.includes(room)
      ? data.rooms.filter((r) => r !== room)
      : [...data.rooms, room];
    onChange("rooms", rooms);
    onBlur("rooms");
  };

  return (
    <div className="space-y-5">
      <SelectField
        id="propertyType"
        label="Property type"
        placeholder="Select property type"
        options={PROPERTY_TYPES}
        value={data.propertyType}
        error={errors.propertyType}
        required
        onChange={(value) => onChange("propertyType", value)}
        onBlur={() => onBlur("propertyType")}
      />

      <fieldset aria-describedby={errors.rooms ? "rooms-error" : undefined}>
        <legend className="contents">
          <FieldLabel as="span" required>
            What do you need?
          </FieldLabel>
        </legend>
        <div className="flex flex-wrap gap-2">
          {ROOMS.map((room) => (
            <ChoiceChip
              key={room.value}
              label={room.label}
              selected={data.rooms.includes(room.value)}
              onToggle={() => toggleRoom(room.value)}
            />
          ))}
        </div>
        <FieldError id="rooms-error" message={errors.rooms} />
      </fieldset>

      <SelectField
        id="timeline"
        label="When do you want to start?"
        placeholder="Select a timeline"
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
