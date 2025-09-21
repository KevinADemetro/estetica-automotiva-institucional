import AccentBar from "./AccentBar";
import Image from "./Image";

function Section({
  title,
  imagePath,
  content,
  list,
}: {
  title?: string;
  imagePath?: string;
  content?: string;
  list?: string[];
}) {
  return (
    <section className="py-5">
      {title && (
        <>
          <h2>{title}</h2>
          <AccentBar />
        </>
      )}
      {content && <p>{content}</p>}
      {imagePath && <Image path={imagePath} alt={title || "Imagem"} className="mt-2" />}
      {list && (
        <ul className="mt-2 list-disc list-inside">
          {list.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Section;
