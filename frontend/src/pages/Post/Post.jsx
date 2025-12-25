import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';

import api from "@libs/axios"
import { formatDate } from '@utils/formatDate';

import PostCard from '@postPage/components/PostCard';
import EmptyState from '@postPage/components/EmptyState';
import Header from '@components/Header';
import { NavButton } from '@components/Button';
import { PathDecoration, StackIcon } from '@components/Decorations';
import Pagination from '@components/Pagination'
import LoadingState from '@components/LoadingState';



const Post = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);

    // states for pagination
    const [currentPage, setCurrentPage] = useState(1);
    const [postsPerPage, setpostsPerPage] = useState(8)

    const lastPostIndex = currentPage * postsPerPage;
    const firstPostIndex = lastPostIndex - postsPerPage;


    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const res = await api.get("/posts", { timeout: 5000 });
                setLoading(false)
                setPosts(res.data.data);
            } catch (err) {
                if (err.code === "ECONNABORTED") {
                    toast.error("The request took too long. Please check your internet connection and try again.");
                } else {
                    toast.error("Couldn’t load the data. Please refresh or try again.");
                }
            } finally { 
                setLoading(false)
            }
        };

        fetchData();
    }, []);

    let content; // isi konten dinamis sesuai kondisi

    if (loading) {
        content = (
            <div className='w-full h-auto aspect-5/2 mt-6 rounded-4xl bg-background/40 backdrop-blur-sm border-2 border-border-card text-foreground grid place-content-center'>
                <LoadingState />
            </div>
        );
    } else if (posts.length > 0) {
        content = (
            <div className='mt-5 grid grid-cols-4 grid-rows-2 gap-x-3 gap-y-4'>
                {posts.slice(firstPostIndex, lastPostIndex).map((post) => (
                    <PostCard isLink
                        key={post.id || post.title}
                        to={`/posts/${post.id}`}
                        title={post.title}
                        author={post.author}
                        content={post.content}
                        createdAt={formatDate(new Date(post.created_at))} />
                ))}
            </div>
        );
    } else {
        content = <EmptyState />;
    }

    return (
        <div className='relative'>
            <Header >
                <li>
                    <NavButton to="create">Create Post</NavButton>
                </li>
            </Header>
            <section className="container max-w-6xl px-16 md:px-0 pt-24 pb-10">
                <PathDecoration />
                <NavButton className="inline-block -mt-10">
                    <span className='inline-block text-base rotate-x-180 -translate-y-0.5 mr-1'>↩</span> Return Home
                </NavButton>

                <div className='w-full mt-4 flex justify-between items-center'   >
                    <h1 className='text-3xl font-medium'>
                        <StackIcon className="inline-block -mt-1 size-7 mr-3 animate-pulse text-accent-lighter" />
                        Posts Collection
                    </h1>

                    <Pagination
                        totalPosts={posts.length}
                        postsPerPage={postsPerPage}
                        setCurrentPage={setCurrentPage}
                        currentPage={currentPage} />
                </div>

                {content}
            </section>
        </div>
    );
};

export default Post;
