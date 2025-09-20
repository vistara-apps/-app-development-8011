import React, { useState } from 'react'
import { FileText, Upload, Search, Filter, Eye, Download, MessageSquare } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Badge } from '../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs'
import DocumentUploader from '../components/Features/DocumentUploader'
import CommentThread from '../components/Features/CommentThread'
import { formatDate } from '../lib/utils'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog'

const Documents = () => {
  const [documents, setDocuments] = useState([
    {
      id: '1',
      title: 'Q4 Market Analysis Report.pdf',
      content: 'Detailed analysis of market trends...',
      format: 'application/pdf',
      uploadDate: new Date('2024-01-15'),
      summary: 'Market analysis reveals significant growth opportunities in the Southeast Asian market, with projected 15% revenue increase potential.',
      insights: [
        { type: 'opportunity', text: 'Southeast Asian market expansion opportunity', confidence: 0.89 },
        { type: 'risk', text: 'Currency fluctuation risks in emerging markets', confidence: 0.76 }
      ]
    },
    {
      id: '2',
      title: 'Customer Feedback Survey.docx',
      content: 'Customer satisfaction survey results...',
      format: 'application/docx',
      uploadDate: new Date('2024-01-14'),
      summary: 'Customer satisfaction survey indicates high NPS scores but reveals areas for improvement in customer support response times.',
      insights: [
        { type: 'recommendation', text: 'Improve customer support response times', confidence: 0.92 },
        { type: 'key_point', text: 'High NPS score of 8.7/10', confidence: 0.95 }
      ]
    }
  ])
  
  const [selectedDocument, setSelectedDocument] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [comments, setComments] = useState([])

  const handleDocumentUpload = (newDocument) => {
    setDocuments(prev => [newDocument, ...prev])
  }

  const handleAddComment = (comment) => {
    setComments(prev => [...prev, comment])
  }

  const filteredDocuments = documents.filter(doc =>
    doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.summary.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getFormatBadge = (format) => {
    if (format.includes('pdf')) return 'PDF'
    if (format.includes('docx') || format.includes('doc')) return 'DOCX'
    if (format.includes('txt')) return 'TXT'
    return 'FILE'
  }

  const getInsightTypeColor = (type) => {
    switch (type) {
      case 'opportunity': return 'text-green-500'
      case 'risk': return 'text-yellow-500'
      case 'recommendation': return 'text-blue-500'
      default: return 'text-purple-500'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Documents</h1>
        <p className="text-muted-foreground mt-2">
          Upload and analyze documents to extract AI-powered insights for better decision making.
        </p>
      </div>

      <Tabs defaultValue="upload" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="upload">Upload & Process</TabsTrigger>
          <TabsTrigger value="library">Document Library</TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="space-y-6">
          <DocumentUploader onUpload={handleDocumentUpload} />
        </TabsContent>

        <TabsContent value="library" className="space-y-6">
          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search documents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>

          {/* Documents Grid */}
          {filteredDocuments.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <FileText className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">No Documents Found</h3>
                <p className="text-muted-foreground">
                  {searchTerm ? 'No documents match your search criteria.' : 'Upload your first document to get started.'}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredDocuments.map((doc) => (
                <Card key={doc.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <CardTitle className="text-lg truncate">{doc.title}</CardTitle>
                        <div className="flex items-center space-x-2 mt-2">
                          <Badge variant="outline">{getFormatBadge(doc.format)}</Badge>
                          <span className="text-sm text-muted-foreground">
                            {formatDate(doc.uploadDate)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    {/* Summary */}
                    <div>
                      <h4 className="font-medium mb-2">AI Summary</h4>
                      <p className="text-sm text-muted-foreground">{doc.summary}</p>
                    </div>

                    {/* Key Insights */}
                    {doc.insights && doc.insights.length > 0 && (
                      <div>
                        <h4 className="font-medium mb-2">Key Insights</h4>
                        <div className="space-y-2">
                          {doc.insights.slice(0, 2).map((insight, index) => (
                            <div key={index} className="flex items-start space-x-2">
                              <div className={`w-2 h-2 rounded-full mt-2 ${
                                insight.type === 'opportunity' ? 'bg-green-500' :
                                insight.type === 'risk' ? 'bg-yellow-500' :
                                insight.type === 'recommendation' ? 'bg-blue-500' : 'bg-purple-500'
                              }`} />
                              <div className="flex-1">
                                <p className="text-sm">{insight.text}</p>
                                <span className="text-xs text-muted-foreground">
                                  {Math.round(insight.confidence * 100)}% confidence
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex flex-wrap gap-2 pt-4 border-t">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[80vh] overflow-auto">
                          <DialogHeader>
                            <DialogTitle>{doc.title}</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-6">
                            <div>
                              <h3 className="font-semibold mb-2">AI Summary</h3>
                              <p className="text-muted-foreground">{doc.summary}</p>
                            </div>
                            
                            <div>
                              <h3 className="font-semibold mb-2">Content Preview</h3>
                              <div className="bg-muted p-4 rounded-lg">
                                <p className="text-sm">{doc.content.substring(0, 500)}...</p>
                              </div>
                            </div>

                            <CommentThread
                              itemId={doc.id}
                              itemType="document"
                              comments={comments.filter(c => c.relatedItemId === doc.id)}
                              onAddComment={handleAddComment}
                            />
                          </div>
                        </DialogContent>
                      </Dialog>
                      
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-1" />
                        Download
                      </Button>
                      
                      <Button variant="outline" size="sm">
                        <MessageSquare className="w-4 h-4 mr-1" />
                        Discuss
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default Documents