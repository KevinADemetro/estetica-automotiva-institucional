async function page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  return <div className="py-50 text-text-primary">{slug}</div>;
}

export default page;
