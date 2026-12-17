type AnnonceMetaProps = {
  author: string;
  createdAt: Date;
};

export default function AnnonceMeta(props: AnnonceMetaProps) {
  return (
    <p className="text-sm text-zinc-600">
      {props.author} · ajouté le{" "}
      <time dateTime={props.createdAt.toISOString()}>
        {props.createdAt.toLocaleString("fr-BE", {
          dateStyle: "long",
          timeStyle: "short",
          timeZone: "Europe/Brussels",
        })}
      </time>
    </p>
  );
}
