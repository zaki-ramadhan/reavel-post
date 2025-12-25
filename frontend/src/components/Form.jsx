import { useState } from 'react';
import { UNSAFE_useScrollRestoration, useNavigate } from 'react-router';
import toast from 'react-hot-toast';

import api from '@libs/axios';
import Label from '@components/Label';
import Input from '@components/Input';
import Button, { CTAButton } from '@components/Button';
import TextArea from '@components/TextArea';
import { useRef } from 'react';
import { LoadingIcon, CloseIcon } from '@components/Decorations';
import { FormContext } from '@contexts/FormContext';

const Form = ({ onSubmit, className = '' }) => {
  const titleRef = useRef(null);

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !author.trim() || !content.trim()) {
      toast.error("All fields are required")
      titleRef.current.focus();
      return;
    }

    setLoading(true);

    try {
      await api.post('/posts', {
        title, author, content
      })
      toast.success("New post created");
    } catch (err) {
      toast.error("Failed to create new post");
    } finally {
      setLoading(false)
      resetForm();
      titleRef.current.focus();
    }

  }

  const resetForm = () => {
    setTitle('')
    setAuthor('')
    setContent('')
  }

  const handleCancel = (e) => {
    e.preventDefault();
    resetForm();
    if (title !== '' || author !== '' || content !== '') titleRef.current.focus();
  }

  // const updatePost = (newData) => postUpdater((prev) =>)

  return (
    <FormContext.Provider value={title}>
      <form onSubmit={handleSubmit} className={`container bg-background-card grid grid-cols-2 gap-5 p-8 rounded-2xl border-2 border-muted-darker/10 shadow-2xl ${className}`}>

        {/* title input */}
        <div className='inline-flex flex-col'>
          <Label htmlFor="title" className="block">Title</Label>
          <span className='relative'>
            <Input id="title"
              ref={titleRef}
              placeholder="Write a title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)} />
            {title && (
              <button
                type="button"
                onClick={() => setTitle("")}
                className="absolute top-6"
              >
                <CloseIcon />
              </button>
            )}
          </span>
        </div>

        {/* author input */}
        <div className='inline-flex flex-col'>
          <Label htmlFor="author" className="block">Author</Label>
          <span className='relative'>
            <Input id="author"
              value={author}
              placeholder="Write your name..."
              onChange={(e) => setAuthor(e.target.value)}
            />
            {author && (
              <button
                type="button"
                onClick={() => setAuthor("")}
                className="absolute top-6"
              >
                <CloseIcon />
              </button>
            )}
          </span>
        </div>

        {/* content input */}
        <div className="mt-2 col-span-2">
          <Label htmlFor="content" className="block">Content</Label>
          <div className="relative w-full">
            <TextArea
              id="content"
              placeholder="Write a content..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full pr-10 block"
            />
            {content && (
              <button
                type="button"
                onClick={() => setContent("")}
                className="absolute top-6"
              >
                <CloseIcon className="size-2.5" />
              </button>
            )}
          </div>
        </div>


        <div className='col-span-2 mt-2 place-self-end space-x-2'>
          <Button onClick={handleCancel} className="px-4 py-2.5 font-medium text-sm text-foreground/60 bg-border-card hover:bg-border-card hover:text-foreground hover:border-gray-500 focus:bg-border-card focus:text-foreground focus:outline-2 focus:outline-gray-400 active:bg-border-card">Cancel</Button>

          <CTAButton isNotLink type="submit" disabled={loading}>
            {loading ? (
              <>
                <LoadingIcon className="inline-block -mt-0.5 mr-0.5  size-5 animate-spin" /> Creating...
              </>
            ) : (
              "Create"
            )}
          </CTAButton>


        </div>
      </form>
    </FormContext.Provider>
  )
}

export default Form
