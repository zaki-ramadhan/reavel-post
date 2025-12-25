import { Routes, Route } from 'react-router'
import Home from '@homePage/Home';
import NotFound from '@pages/NotFound';
import About from '@aboutPage/About'
import Post from '@postPage/Post';
import PostDetail from '@postPage/PostDetail';
import CreatePost from '@postPage/CreatePost';

function App() {
  return (
    <Routes>
      <Route index element={<Home />} />
      <Route path="posts">
        <Route index element={<Post />} />
        <Route path="create" element={<CreatePost />} />
        <Route path=":id" element={<PostDetail />} />
      </Route>
      <Route path="about/reavel-post" element={<About />} />

      {/* error */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
