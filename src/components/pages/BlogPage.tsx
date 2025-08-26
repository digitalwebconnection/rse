import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Link } from 'react-router-dom';

/**
 * Blog-post meta-data type
 */
export type Post = {
  id: number;
  title: string;
  date: string; // ISO string
  excerpt: string;
  cover: string;
  slug: string; // route-segment that points to blog1.tsx, blog2.tsx
};

/* -------------------------------------------------------------------------- */
/*                                Blog posts                                  */
/* -------------------------------------------------------------------------- */
export const posts: Post[] = [
  {
    id: 1,
    title: 'Solar Panel Price in Mumbai for High-Rise Buildings',
    date: '2025-06-30',
    excerpt:
      'High-rise societies are turning rooftops into power plants. Explore real installation costs, savings, and timing for Mumbai.',
    cover:
      'https://cdn.britannica.com/94/192794-050-3F3F3DDD/panels-electricity-order-sunlight.jpg',
    slug: 'blog1',
  },
  {
    id: 2,
    title: 'National Portal for Rooftop Solar | Rising Sun Electric',
    date: '2025-06-30',
    excerpt:
      'One link, no intermediaries—learn how India’s National Portal lets you install rooftop solar and claim subsidies in minutes.',
    cover:
      'https://redington.solar/wp-content/uploads/2024/07/2.Different-Types-of-Solar-Energy-for-Solar-Systems-1024x1024.jpg',
    slug: 'blog2',
  },
];

/* -------------------------------------------------------------------------- */
/*                              Blog Listing UI                               */
/* -------------------------------------------------------------------------- */
export default function BlogPage() {
  // Keep refs to each card for the GSAP stagger
  const cardsRef = useRef<HTMLAnchorElement[]>([]);

  /* Animate cards on first mount */
  useEffect(() => {
    if (cardsRef.current.length) {
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out',
        },
      );
    }
  }, []);

  return (
    <div className="min-h-screen py-16 px-4 md:px-20 bg-gray-50 font-inter">
      {/* Hero */}
      <section className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-800">
          Rising Sun Elertic
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-gray-600">
          Ideas, stories, and tips from our team on building modern digital experiences.
        </p>
      </section>

      {/* Blog grid */}
      <section className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, i) => (
          <Link
            key={post.id}
            to={`/blog/${post.slug}`}
            ref={(el) => {
              if (el) cardsRef.current[i] = el;
            }}
            className="post-card flex flex-col bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <img
              src={post.cover}
              alt={post.title}
              className="w-full h-48 object-cover"
            />

            <div className="p-6 space-y-3 flex-1 flex flex-col">
              <span className="text-sm text-primary font-semibold">
                {new Date(post.date).toLocaleDateString('en-IN', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>

              <h3 className="text-xl font-bold text-gray-800 line-clamp-2">
                {post.title}
              </h3>

              <p className="text-gray-600 line-clamp-3 flex-1">
                {post.excerpt}
              </p>

              <span className="mt-4 inline-block text-primary font-semibold hover:underline">
                Read more →
              </span>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}

