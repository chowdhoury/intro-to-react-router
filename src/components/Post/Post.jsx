import React from 'react';
import { Link } from 'react-router';

const Post = ({ post }) => {
    return <div className='my-5 border-2 border-gray-200 p-5 rounded-xl'>
        <h1 className='mb-5'>{post.title}</h1>
        <Link to={`/posts/${post.id}`}>Details</Link>
  </div>;
};

export default Post;