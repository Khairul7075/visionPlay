import CommentItem from './components/CommentItem'
import { useState } from 'react'
import './App.css'

const initialCommentsList = [
  {
    uniqueNo: 1,
    name: 'Rahul',
    commentText: 'The ending is so good!',
  },
  {
    uniqueNo: 2,
    name: 'Floyd Miles',
    commentText: 'The attention to detail in the animation is amazing!',
  },
  {
    uniqueNo: 3,
    name: 'Jacob',
    commentText: 'The storytelling is fantastic, simple yet impactful!',
  },
  {
    uniqueNo: 4,
    name: 'Devon Lane',
    commentText: 'The soundtrack perfectly complements the animation!',
  },
]

const App = () => { 
  const [searchInput, setSearchInput] = useState('') 
  const [commentsList, setCommentsList] = useState(initialCommentsList)  
  const [likes, setLikes] = useState(0) 
  const [newCommentName, setNewCommentName] = useState('')
  const [newCommentText, setNewCommentText] = useState('')  

  const deleteComment = uniqueNo => {
    const filteredComments = commentsList.filter(
      eachComment => eachComment.uniqueNo !== uniqueNo
    )
    setCommentsList(filteredComments)
  }  

  const handleLike = () => {
    setLikes(prevLikes => prevLikes + 1)
  }
  const handleAddComment = event => {
    event.preventDefault()
    const newComment = {
      uniqueNo: commentsList.length + 1,
      name: newCommentName,
      commentText: newCommentText,
    }
    setCommentsList(prevCommentsList => [
      ...prevCommentsList,
      newComment,
    ])
    setNewCommentName('')
    setNewCommentText('')
  }   

  const searchResult = commentsList.filter(eachComment =>
    eachComment.name.toLowerCase().includes(searchInput.toLowerCase())
  )
  return (
    <div className="main-container">
      <div className="header-container">
        <div className="header-elements-container">
          <img
            src="https://assets.ccbp.in/frontend/hooks/nxt-player-logo-img.png"
            alt="nxt player logo"
            className="logo"
          />
        </div>
      </div>
      <div className="video-player-container">
        <video
          src="https://s3.ap-south-1.amazonaws.com/new-assets.ccbp.in/frontend/static-website/big_buck_bunny_crujfx.mp4"
          controls
          width="100%"
          className="video-player"
        />
        <h1 className="video-title">Big Buck Bunny</h1>
        <p className="video-stats">8,100,195 views - May 29, 2008</p>
        <button className="like-button" onClick={handleLike}>Like {likes}</button>   
         
        <hr className="horizontal-line" />
      </div>
      <div className="comments-container">
        <div className="comments-header">
          <p className="comments-title">Comments</p>
          <input type='search' className = 'search-input' 
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder='Search Comments'/>
        </div>
          <div className="add-comment-container">
          <form className="comment-form" onSubmit={handleAddComment}>
            <input
              type="text"
              className="name-input"
              value={newCommentName}
              onChange={e => setNewCommentName(e.target.value)}
              placeholder="Your Name"
              required
            />
            <textarea
              className="comment-textarea"
              value={newCommentText}
              onChange={e => setNewCommentText(e.target.value)}
              placeholder="Your Comment"
              required
            />
            <button type="submit" className="add-comment-button">
              Add Comment
            </button>
          </form>
        </div>   
        <ul className="comments-list">
          {searchResult.map(eachComment => (
            <CommentItem
              key={eachComment.uniqueNo}
              commentDetails={eachComment}
              deleteComment={deleteComment}
            />
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App
