import Image from "@/components/Image";

async function page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  return (
    <div className="py-50 text-text-primary">
      <Image path="/images/about" alt="teste" />
    </div>
  );
}

export default page;
