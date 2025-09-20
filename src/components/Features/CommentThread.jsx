import React, { useState } from 'react'
import { MessageCircle, Reply, MoreHorizontal, User } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Textarea } from '../ui/textarea'
import { formatDate, generateId } from '../../lib/utils'

const CommentThread = ({ itemId, itemType, comments = [], onAddComment, className }) => {
  const [newComment, setNewComment] = useState('')
  const [replyTo, setReplyTo] = useState(null)
  const [isAddingComment, setIsAddingComment] = useState(false)

  const handleAddComment = async () => {
    if (!newComment.trim()) return
    
    setIsAddingComment(true)
    
    const comment = {
      id: generateId(),
      userId: 'user-1', // Mock user ID
      userName: 'John Doe',
      text: newComment,
      createdAt: new Date(),
      parentId: replyTo?.id || null
    }
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500))
    
    onAddComment?.(comment)
    setNewComment('')
    setReplyTo(null)
    setIsAddingComment(false)
  }

  const handleReply = (comment) => {
    setReplyTo(comment)
    setNewComment(`@${comment.userName} `)
  }

  const topLevelComments = comments.filter(c => !c.parentId)
  const getReplies = (commentId) => comments.filter(c => c.parentId === commentId)

  return (
    <div className={className}>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-lg">
            <MessageCircle className="w-5 h-5" />
            <span>Discussion ({comments.length})</span>
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* Add new comment */}
          <div className="space-y-3">
            {replyTo && (
              <div className="bg-muted p-3 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  Replying to <span className="font-medium">{replyTo.userName}</span>
                </p>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setReplyTo(null)}
                  className="mt-1"
                >
                  Cancel Reply
                </Button>
              </div>
            )}
            
            <Textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder={replyTo ? "Write a reply..." : "Add a comment..."}
              className="min-h-[80px]"
            />
            
            <div className="flex justify-end">
              <Button 
                onClick={handleAddComment}
                disabled={!newComment.trim() || isAddingComment}
                size="sm"
              >
                {isAddingComment ? (
                  <>
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                    Posting...
                  </>
                ) : (
                  replyTo ? 'Reply' : 'Comment'
                )}
              </Button>
            </div>
          </div>

          {/* Comments list */}
          {topLevelComments.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <MessageCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No comments yet. Start the discussion!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {topLevelComments.map((comment) => (
                <div key={comment.id} className="space-y-3">
                  {/* Main comment */}
                  <div className="bg-muted/50 rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="w-4 h-4 text-primary-foreground" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-medium">{comment.userName}</span>
                          <span className="text-sm text-muted-foreground">
                            {formatDate(comment.createdAt)}
                          </span>
                        </div>
                        
                        <p className="text-sm leading-relaxed">{comment.text}</p>
                        
                        <div className="flex items-center space-x-2 mt-3">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleReply(comment)}
                          >
                            <Reply className="w-3 h-3 mr-1" />
                            Reply
                          </Button>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Replies */}
                  {getReplies(comment.id).map((reply) => (
                    <div key={reply.id} className="ml-8">
                      <div className="bg-muted/30 rounded-lg p-3">
                        <div className="flex items-start space-x-3">
                          <div className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                            <User className="w-3 h-3 text-secondary-foreground" />
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="font-medium text-sm">{reply.userName}</span>
                              <span className="text-xs text-muted-foreground">
                                {formatDate(reply.createdAt)}
                              </span>
                            </div>
                            
                            <p className="text-sm leading-relaxed">{reply.text}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default CommentThread