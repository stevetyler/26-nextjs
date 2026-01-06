import Link from "next/link";

export default function BlogPage() {
    return (
        <main>
            <h1>Blog Page</h1>
            <p>Welcome to the blog page. Here you'll find the latest articles and updates.</p>
            <p><Link href="/blog/post-1">Post 1</Link></p>
            <p><Link href="/blog/post-2">Post 2</Link></p>
        </main>
    );

}