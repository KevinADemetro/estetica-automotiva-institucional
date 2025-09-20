function SectionFade({ type = "primary" }: { type?: "primary" | "secondary" }) {
  return (
    <>
      {type === "primary" ? (
        <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-b from-transparent to-bg-500" />
      ) : (
        <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-b from-transparent to-bg-300" />
      )}
    </>
  );
}

export default SectionFade;
