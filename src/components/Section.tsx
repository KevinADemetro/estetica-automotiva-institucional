import AccentBar from "./AccentBar";
import Image from "./Image";

function Section({
  title,
  imagesPaths,
  content,
  list,
}: {
  title?: string;
  imagesPaths?: string[];
  content?: string;
  list?: string[];
}) {
  return (
    <section className={`py-5 ${imagesPaths ? "sm:col-span-2" : ""}`}>
      {title && (
        <>
          <h2>{title}</h2>
          <AccentBar />
        </>
      )}
      {content && <p>{content}</p>}
      {imagesPaths && (
        <div className="sm:grid sm:grid-cols-2">
          {imagesPaths.map((imagePath) => (
            <Image
              key={imagePath}
              path={imagePath}
              alt={title || "Imagem"}
              className="mt-2 sm:h-[90vh]"
            />
          ))}
        </div>
      )}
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
