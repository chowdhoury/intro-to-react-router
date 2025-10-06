import React, { use } from 'react';
import Post from '../Post/Post';

const Posts = ({ postPromise }) => {
    const posts = use(postPromise);
    // console.log(posts);
    return <div>
      <h1>This is posts</h1>
      {
        posts.map(post=><Post key={post.id} post={post}></Post>)
      }
  </div>;
};

export default Posts;