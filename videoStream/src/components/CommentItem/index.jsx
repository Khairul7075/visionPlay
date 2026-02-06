import './index.css'

const CommentItem = props => {
  const {commentDetails, deleteComment} = props  
  const {name, commentText} = commentDetails 

  

  const initial = name ? name[0].toUpperCase() : ''

  return (
    
      <li className="list-item">
        <div className="intial-and-comment-container">
          <p className="initial">{initial}</p>
          <div className="name-and-comment-container">
            <p className="name-text">{name}</p>
            <p className="comment-text">{commentText}</p>
          </div> 
          <button className="like-button" type="button">Like</button>
        </div>  
        <button className="delete-button" type="button" onClick={() => deleteComment(commentDetails.uniqueNo) }>Delete</button>   
        <hr className="horizontal-line" />
      </li>
      
    
  )
}

export default CommentItem
