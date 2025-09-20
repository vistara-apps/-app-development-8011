import React, { useState } from 'react'
import { Users, UserPlus, MessageCircle, Share, Crown, User } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Badge } from '../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog'
import { formatDate, generateId } from '../lib/utils'

const Teams = () => {
  const [teams, setTeams] = useState([
    {
      id: '1',
      name: 'Strategic Planning Team',
      description: 'Cross-functional team focused on long-term strategic initiatives',
      members: [
        { id: '1', name: 'John Doe', role: 'Team Lead', email: 'john@company.com', avatar: 'JD' },
        { id: '2', name: 'Sarah Chen', role: 'Analyst', email: 'sarah@company.com', avatar: 'SC' },
        { id: '3', name: 'Mike Johnson', role: 'Consultant', email: 'mike@company.com', avatar: 'MJ' }
      ],
      createdAt: new Date('2024-01-10'),
      lastActivity: new Date('2024-01-15'),
      documentsShared: 12,
      frameworksUsed: 8
    },
    {
      id: '2',
      name: 'Market Analysis Group',
      description: 'Dedicated team for market research and competitive analysis',
      members: [
        { id: '4', name: 'Alex Rodriguez', role: 'Lead Researcher', email: 'alex@company.com', avatar: 'AR' },
        { id: '5', name: 'Emma Wilson', role: 'Data Analyst', email: 'emma@company.com', avatar: 'EW' }
      ],
      createdAt: new Date('2024-01-05'),
      lastActivity: new Date('2024-01-14'),
      documentsShared: 8,
      frameworksUsed: 5
    }
  ])

  const [newTeam, setNewTeam] = useState({
    name: '',
    description: ''
  })

  const [inviteEmail, setInviteEmail] = useState('')
  const [selectedTeam, setSelectedTeam] = useState(null)

  const createTeam = () => {
    if (!newTeam.name || !newTeam.description) return

    const team = {
      id: generateId(),
      ...newTeam,
      members: [
        { id: '1', name: 'John Doe', role: 'Team Lead', email: 'john@company.com', avatar: 'JD' }
      ],
      createdAt: new Date(),
      lastActivity: new Date(),
      documentsShared: 0,
      frameworksUsed: 0
    }

    setTeams(prev => [team, ...prev])
    setNewTeam({ name: '', description: '' })
  }

  const inviteToTeam = (teamId) => {
    if (!inviteEmail) return

    // In a real app, this would send an email invitation
    console.log(`Inviting ${inviteEmail} to team ${teamId}`)
    setInviteEmail('')
  }

  const recentActivity = [
    {
      id: '1',
      type: 'document',
      action: 'shared Q4 Market Analysis',
      user: 'Sarah Chen',
      team: 'Strategic Planning Team',
      time: '2 hours ago'
    },
    {
      id: '2',
      type: 'framework',
      action: 'completed SWOT Analysis',
      user: 'Mike Johnson',
      team: 'Strategic Planning Team',
      time: '4 hours ago'
    },
    {
      id: '3',
      type: 'comment',
      action: 'commented on Market Expansion Strategy',
      user: 'Alex Rodriguez',
      team: 'Market Analysis Group',
      time: '6 hours ago'
    }
  ]

  const getActivityIcon = (type) => {
    switch (type) {
      case 'document': return <Share className="w-4 h-4 text-blue-500" />
      case 'framework': return <Crown className="w-4 h-4 text-purple-500" />
      case 'comment': return <MessageCircle className="w-4 h-4 text-green-500" />
      default: return <User className="w-4 h-4" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Teams & Collaboration</h1>
          <p className="text-muted-foreground mt-2">
            Collaborate with your team on decision-making processes and share insights.
          </p>
        </div>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <UserPlus className="w-4 h-4 mr-2" />
              Create Team
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Team</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Team Name</label>
                <Input
                  value={newTeam.name}
                  onChange={(e) => setNewTeam(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter team name"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Description</label>
                <Input
                  value={newTeam.description}
                  onChange={(e) => setNewTeam(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe the team's purpose"
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline">Cancel</Button>
                <Button onClick={createTeam} disabled={!newTeam.name || !newTeam.description}>
                  Create Team
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="teams" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="teams">My Teams</TabsTrigger>
          <TabsTrigger value="activity">Recent Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="teams" className="space-y-6">
          {/* Teams Grid */}
          {teams.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <Users className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">No Teams Yet</h3>
                <p className="text-muted-foreground">
                  Create your first team to start collaborating with colleagues.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {teams.map((team) => (
                <Card key={team.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{team.name}</CardTitle>
                        <p className="text-muted-foreground mt-1">{team.description}</p>
                      </div>
                      <Badge variant="outline">
                        {team.members.length} members
                      </Badge>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    {/* Team Stats */}
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-lg font-semibold">{team.documentsShared}</div>
                        <div className="text-xs text-muted-foreground">Documents</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold">{team.frameworksUsed}</div>
                        <div className="text-xs text-muted-foreground">Frameworks</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold">{team.members.length}</div>
                        <div className="text-xs text-muted-foreground">Members</div>
                      </div>
                    </div>

                    {/* Team Members */}
                    <div>
                      <h4 className="font-medium mb-2">Members</h4>
                      <div className="space-y-2">
                        {team.members.slice(0, 3).map((member) => (
                          <div key={member.id} className="flex items-center space-x-2">
                            <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-xs text-primary-foreground">
                              {member.avatar}
                            </div>
                            <span className="text-sm font-medium">{member.name}</span>
                            <Badge variant="outline" className="text-xs">
                              {member.role}
                            </Badge>
                          </div>
                        ))}
                        {team.members.length > 3 && (
                          <div className="text-sm text-muted-foreground">
                            +{team.members.length - 3} more members
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-2 pt-4 border-t">
                      <Button variant="outline" size="sm">
                        View Team
                      </Button>
                      
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm">
                            <UserPlus className="w-3 h-3 mr-1" />
                            Invite
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Invite to {team.name}</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div>
                              <label className="text-sm font-medium">Email Address</label>
                              <Input
                                type="email"
                                value={inviteEmail}
                                onChange={(e) => setInviteEmail(e.target.value)}
                                placeholder="colleague@company.com"
                              />
                            </div>
                            <div className="flex justify-end space-x-2">
                              <Button variant="outline">Cancel</Button>
                              <Button 
                                onClick={() => inviteToTeam(team.id)}
                                disabled={!inviteEmail}
                              >
                                Send Invitation
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                      
                      <Button variant="outline" size="sm">
                        <MessageCircle className="w-3 h-3 mr-1" />
                        Discuss
                      </Button>
                    </div>

                    <div className="text-xs text-muted-foreground">
                      Last activity: {formatDate(team.lastActivity)}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="activity" className="space-y-6">
          {/* Activity Feed */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Team Activity</CardTitle>
            </CardHeader>
            <CardContent>
              {recentActivity.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <MessageCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>No recent activity. Start collaborating with your team!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3 p-3 bg-muted/50 rounded-lg">
                      {getActivityIcon(activity.type)}
                      <div className="flex-1">
                        <p className="text-sm">
                          <span className="font-medium">{activity.user}</span> {activity.action}
                        </p>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {activity.team}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{activity.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default Teams