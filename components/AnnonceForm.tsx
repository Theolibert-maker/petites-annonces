import Button from "@/components/Button";
import Field from "@/components/Field";
import TextArea from "@/components/TextArea";

type AnnonceFormProps = {
  action: (formData: FormData) => Promise<void>;
  submitLabel: string;
  annonce?: { title: string; price: number; description: string };
};

export default function AnnonceForm(props: AnnonceFormProps) {
  return (
    <form action={props.action} className="mt-6 flex flex-col gap-4">
      <Field
        label="Titre"
        name="title"
        required
        maxLength={255}
        defaultValue={props.annonce?.title}
      />
      <Field
        label="Prix"
        name="price"
        type="number"
        required
        min={1}
        defaultValue={props.annonce?.price}
      />
      <TextArea
        label="Description"
        name="Description"
        required
        defaultValue={props.annonce?.description}
      />
      <Button type="submit" className="self-start">
        {props.submitLabel}
      </Button>
    </form>
  );
}
