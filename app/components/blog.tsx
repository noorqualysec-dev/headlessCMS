import Link from "next/link";

async function getPosts() {
  const res = await fetch(
    "https://floralwhite-wombat-415522.hostingersite.com/wp-json/wp/v2/posts?_embed",
    {
      cache: "no-store",
    }
  );

  return res.json();
}

export default async function Blog() {
  const posts = await getPosts();

  return (
    <section className="py-24 bg-[#f7f5ff]">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold mb-4">
            Latest Cybersecurity Blogs
          </h2>

          <p className="text-gray-600">
            Explore the latest trends, threats, and security insights.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post: any) => {
            const image =
              post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

            return (
              <Link
                href={`/blog/${post.slug}`}
                key={post.id}
              >
                <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:-translate-y-2 hover:shadow-2xl transition duration-300 cursor-pointer h-full">

                  {image && (
                    <img
                      src={image}
                      alt={post.title.rendered}
                      className="w-full h-60 object-cover"
                    />
                  )}

                  <div className="p-6">

                    <h3
                      className="text-2xl font-bold mb-4"
                      dangerouslySetInnerHTML={{
                        __html: post.title.rendered,
                      }}
                    />

                    <div
                      className="text-gray-600 mb-6 line-clamp-3"
                      dangerouslySetInnerHTML={{
                        __html: post.excerpt.rendered,
                      }}
                    />

                    <button className="bg-gradient-to-r from-blue-600 to-pink-500 text-white px-5 py-2 rounded-full">
                      Read More
                    </button>

                  </div>
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}