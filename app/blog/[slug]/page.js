export default function BlogPostPage({ params }) {
    return (
        <main>
            <h1>Blog Post: {params.slug}</h1>
            <p>This is the blog post content for the post with the slug: {params.slug}.</p>
        </main>
    );
}