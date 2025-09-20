import React, { useState, useRef } from 'react'
import { Upload, FileText, X, CheckCircle, Loader2 } from 'lucide-react'
import { Button } from '../ui/button'
import { Card, CardContent } from '../ui/card'
import { cn, simulateDelay, generateId } from '../../lib/utils'

const DocumentUploader = ({ onUpload, className }) => {
  const [dragActive, setDragActive] = useState(false)
  const [files, setFiles] = useState([])
  const [processing, setProcessing] = useState({})
  const fileInputRef = useRef(null)

  const handleFiles = async (fileList) => {
    const newFiles = Array.from(fileList).map(file => ({
      id: generateId(),
      file,
      status: 'pending'
    }))
    
    setFiles(prev => [...prev, ...newFiles])
    
    // Process each file
    for (const fileItem of newFiles) {
      setProcessing(prev => ({ ...prev, [fileItem.id]: true }))
      
      try {
        // Simulate processing delay
        await simulateDelay(2000)
        
        // Mock AI processing result
        const summary = `This document contains key insights about ${fileItem.file.name.split('.')[0]}. The AI has identified 3 critical decision points and extracted 5 key recommendations for strategic planning.`
        
        const processedDoc = {
          id: fileItem.id,
          title: fileItem.file.name,
          content: await fileItem.file.text(),
          format: fileItem.file.type,
          uploadDate: new Date(),
          summary,
          insights: [
            { type: 'key_point', text: 'Market opportunity identified in Q2 projections', confidence: 0.92 },
            { type: 'risk', text: 'Potential supply chain disruption risk', confidence: 0.87 },
            { type: 'recommendation', text: 'Consider diversifying supplier base', confidence: 0.94 }
          ]
        }
        
        setFiles(prev => prev.map(f => 
          f.id === fileItem.id ? { ...f, status: 'completed', data: processedDoc } : f
        ))
        
        onUpload?.(processedDoc)
      } catch (error) {
        setFiles(prev => prev.map(f => 
          f.id === fileItem.id ? { ...f, status: 'error' } : f
        ))
      } finally {
        setProcessing(prev => ({ ...prev, [fileItem.id]: false }))
      }
    }
  }

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files)
    }
  }

  const handleInputChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files)
    }
  }

  const removeFile = (id) => {
    setFiles(prev => prev.filter(f => f.id !== id))
  }

  return (
    <div className={cn("space-y-4", className)}>
      {/* Upload area */}
      <Card 
        className={cn(
          "border-2 border-dashed transition-colors cursor-pointer",
          dragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
        )}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <CardContent className="p-8 text-center">
          <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-lg font-semibold mb-2">Upload Documents</h3>
          <p className="text-muted-foreground mb-4">
            Drag and drop files here, or click to browse
          </p>
          <p className="text-sm text-muted-foreground">
            Supports PDF, DOCX, TXT files up to 10MB
          </p>
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            accept=".pdf,.docx,.doc,.txt"
            multiple
            onChange={handleInputChange}
          />
        </CardContent>
      </Card>

      {/* File list */}
      {files.length > 0 && (
        <div className="space-y-2">
          <h4 className="font-medium">Processing Files</h4>
          {files.map((fileItem) => (
            <Card key={fileItem.id} className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <FileText className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{fileItem.file.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {(fileItem.file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {processing[fileItem.id] && (
                    <Loader2 className="w-4 h-4 animate-spin text-primary" />
                  )}
                  {fileItem.status === 'completed' && (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  )}
                  {fileItem.status === 'error' && (
                    <X className="w-4 h-4 text-destructive" />
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeFile(fileItem.id)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              {fileItem.status === 'completed' && fileItem.data && (
                <div className="mt-3 pt-3 border-t">
                  <p className="text-sm text-muted-foreground">
                    {fileItem.data.summary}
                  </p>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default DocumentUploader