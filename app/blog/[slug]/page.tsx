import Header from "../../components/header";
import Footer from "../../components/footer";

async function getPost(slug: string) {
  const res = await fetch(
    `https://floralwhite-wombat-415522.hostingersite.com/wp-json/wp/v2/posts?slug=${slug}&_embed`,
    {
      cache: "no-store",
    }
  );

  const data = await res.json();

  return data[0];
}

export default async function BlogDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {

  const { slug } = await params;

  const post = await getPost(slug);

  if (!post) {
    return (
      <>
        <Header />

        <div className="text-center py-40 text-4xl font-bold">
          Blog Not Found
        </div>

        <Footer />
      </>
    );
  }

  const image =
    post?._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

  return (
    <>
      <Header />

      <main className="max-w-4xl mx-auto py-20 px-6">

        {image && (
          <img
            src={image}
            alt={post.title.rendered}
            className="w-full h-[500px] object-cover rounded-3xl mb-10"
          />
        )}

        <h1
          className="text-5xl font-bold mb-8 leading-tight"
          dangerouslySetInnerHTML={{
            __html: post.title.rendered,
          }}
        />

        <div
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{
            __html: post.content.rendered,
          }}
        />

      </main>

      <Footer />
    </>
  );
}