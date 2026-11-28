import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import CommenHero from '../../molecules/CommenHero'
import "@/uploads/styles/blogs/blogs.css"

const blogsData = [
    {
        id: 1,
        date: "28th August, 2025",
        title: "Workshop- Basics for Arts and Craft",
        desc: "An engaging workshop introducing children to the fundamentals of arts and crafts through hands-on activities.",
        image: "/assets/images/blogs/11.jpg",
    },
    {
        id: 2,
        date: "28th August, 2025",
        title: "Young Explorers – Nature Walk",
        desc: "An outdoor learning experience that encourages children to observe plants, insects, and their surroundings.",
        image: "/assets/images/blogs/22.jpg",
    },
    {
        id: 3,
        date: "28th August, 2025",
        title: "Introduction to Yoga and Mindfulness",
        desc: "An introductory session designed to help children explore simple yoga poses, breathing exercises, and mindful",
        image: "/assets/images/blogs/33.jpg",
    },
    {
        id: 4,
        date: "28th August, 2025",
        title: "Workshop- Basics for Arts and Craft",
        desc: "An engaging workshop introducing children to the fundamentals of arts and crafts through hands-on activities.",
        image: "/assets/images/blogs/11.jpg",
    },
    {
        id: 5,
        date: "28th August, 2025",
        title: "Young Explorers – Nature Walk",
        desc: "An outdoor learning experience that encourages children to observe plants, insects, and their surroundings.",
        image: "/assets/images/blogs/22.jpg",
    },
    {
        id: 6,
        date: "28th August, 2025",
        title: "Introduction to Yoga and Mindfulness",
        desc: "An introductory session designed to help children explore simple yoga poses, breathing exercises, and mindful.",
        image: "/assets/images/blogs/33.jpg",
    },
];

const BlogsPage = () => {
    return (
        <>
            <CommenHero
                title="News and Events"
                description="Building meaningful partnerships between parents, educators, and the community to create a nurturing environment where every child thrives."
                bgVideo="/assets/video/blog-banner.mp4"
                videoPoster="/assets/video/postar/blogs-poster.png"
            />

            <section className="blogs-listing-sec">
                <div className="container">
                    <div className="blog-listing-grid">
                        {blogsData.map((blog) => (
                            <Link href="/blogs/blog-detail" key={blog.id} className="blog-card">
                                <figure>
                                    <Image
                                        src={blog.image}
                                        width={420}
                                        height={260}
                                        alt={blog.title}
                                    />
                                </figure>
                                <div className="blog-card-body">
                                    <span className="blog-date">{blog.date}</span>
                                    <h3>{blog.title}</h3>
                                    <p>{blog.desc}</p>
                                    <button type="button" className="read-more-link">
                                        <span>Read More</span>
                                        <span aria-hidden="true">&#8599;</span>
                                    </button>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}

export default BlogsPage
