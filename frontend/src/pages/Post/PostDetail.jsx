import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import toast from 'react-hot-toast';

import api from '@libs/axios';
import { formatDate } from '@utils/formatDate';

import PostCard from '@postPage/components/PostCard';
import Header from '@components/Header';
import LoadingState from '@components/LoadingState';
import Form from '@components/Form'
import { PathDecoration } from '@components/Decorations';

const PostDetail = () => {
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(false);
    const [saving, setsaving] = useState(false);

    const { id } = useParams(); // Get the "id"     value from the route URL
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const res = await api.get(`/posts/${id}`);

                setTimeout(() => {
                    setPost(res.data.data);
                    setLoading(false);
                }, 2000);
            } catch (err) {
                console.error(`Error fetching data : ${err}`);
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    let content;

    if (loading) {
        content = (
            <div className='inset-0 grid
             place-content-center'>
                <LoadingState />
            </div>
        )
    } else if (!loading && post) {
        content = <PostCard title={post.title} author={post.author} content={post.content} createdAt={formatDate(new Date(post.created_at))} className="max-w-xl rounded-4xl rounded-br-4xl " />
    }

    const handleUpdate = (id, data) => {
        setsaving(true)

        try {
            api.put(`/post${id}`, data)
            toast.success(`Post ${id} Updated Successfully`)
            navigate('/')
        } catch (err) {
            toast.error("Failed to Update Post")
        } finally {
            setsaving(false);
        }
    }

    return (
        <>
            <Header />
            <PathDecoration />
            <section className="container max-w-6xl grid grid-cols-2 gap-8 py-24">
                {content}

                <Form>

                </Form>
            </section>
        </>
    )
}

export default PostDetail
