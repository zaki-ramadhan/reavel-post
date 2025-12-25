import Form from '@components/Form'
import { PathDecoration } from '@components/Decorations';
import { NavButton } from '@components/Button';
import Header from '@components/Header';

const CreatePost = () => {
  return (
    <section className="container max-w-2xl min-h-screen py-12 text-foreground flex flex-col items-center justify-center">
      <Header />

      <PathDecoration />

      <NavButton>
        <span className='inline-block text-base rotate-x-180 -translate-y-0.5 mr-1'>↩</span> Return Home
      </NavButton>

      <h1 className='mt-3 place-self-start text-3xl font-medium'>Create New Post</h1>

      <Form className="mt-5" />
    </section>
  )
}

export default CreatePost
