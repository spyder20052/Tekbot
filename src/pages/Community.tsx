import React, { useState } from 'react';
import { MessageSquare, Users, Hash, Plus, Search, Send, ThumbsUp, Reply, MoreVertical } from 'lucide-react';

const Community: React.FC = () => {
  const [selectedChannel, setSelectedChannel] = useState('general');
  const [newMessage, setNewMessage] = useState('');

  const channels = [
    { id: 'general', name: 'général', members: 2456, description: 'Discussions générales' },
    { id: 'help', name: 'aide', members: 1234, description: 'Questions et support' },
    { id: 'projects', name: 'projets', members: 892, description: 'Partagez vos créations' },
    { id: 'electronics', name: 'électronique', members: 678, description: 'Circuits et composants' },
    { id: 'programming', name: 'programmation', members: 1567, description: 'Code et algorithmes' },
    { id: 'competitions', name: 'compétitions', members: 445, description: 'Défis et tournois' }
  ];

  const messages = [
    {
      id: 1,
      user: {
        name: 'Sarah Chen',
        avatar: 'https://images.pexels.com/photos/1239288/pexels-photo-1239288.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&fit=crop&crop=face',
        level: 28,
        role: 'instructor'
      },
      content: 'Bonjour à tous ! J\'ai publié un nouveau tutoriel sur la vision par ordinateur. N\'hésitez pas à me faire vos retours !',
      timestamp: 'Il y a 5 minutes',
      likes: 12,
      replies: 3,
      attachments: [
        {
          type: 'link',
          title: 'Tutoriel: Vision par Ordinateur avec OpenCV',
          url: '#'
        }
      ]
    },
    {
      id: 2,
      user: {
        name: 'Marcus Rodriguez',
        avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&fit=crop&crop=face',
        level: 27,
        role: 'member'
      },
      content: 'Quelqu\'un peut m\'aider avec les servomoteurs ? Mon robot ne bouge pas correctement...',
      timestamp: 'Il y a 15 minutes',
      likes: 5,
      replies: 8
    },
    {
      id: 3,
      user: {
        name: 'Emma Wilson',
        avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&fit=crop&crop=face',
        level: 26,
        role: 'member'
      },
      content: 'J\'ai enfin terminé mon projet de bras robotique ! 🎉 Merci à tous pour vos conseils.',
      timestamp: 'Il y a 1 heure',
      likes: 24,
      replies: 12,
      attachments: [
        {
          type: 'image',
          url: 'https://images.pexels.com/photos/3861943/pexels-photo-3861943.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop'
        }
      ]
    },
    {
      id: 4,
      user: {
        name: 'Liam Johnson',
        avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&fit=crop&crop=face',
        level: 25,
        role: 'member'
      },
      content: 'Est-ce que quelqu\'un connaît une bonne alternative à Gazebo pour les simulations ? Je cherche quelque chose de plus léger.',
      timestamp: 'Il y a 2 heures',
      likes: 8,
      replies: 15
    }
  ];

  const onlineUsers = [
    {
      name: 'Dr. Marie Dubois',
      avatar: 'https://images.pexels.com/photos/1239288/pexels-photo-1239288.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop&crop=face',
      status: 'Instructeur',
      role: 'instructor'
    },
    {
      name: 'Alex Roboticien',
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop&crop=face',
      status: 'En ligne',
      role: 'member'
    },
    {
      name: 'Sophie Martin',
      avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop&crop=face',
      status: 'En cours',
      role: 'member'
    }
  ];

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'instructor': return 'text-purple-600';
      case 'admin': return 'text-red-600';
      default: return 'text-blue-600';
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'instructor': return 'Instructeur';
      case 'admin': return 'Admin';
      default: return 'Membre';
    }
  };

  const currentChannel = channels.find(c => c.id === selectedChannel);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex h-screen pt-16">
        {/* Sidebar */}
        <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
          {/* Community Header */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-xl font-bold text-gray-900">Communauté</h1>
              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                <Plus className="h-5 w-5" />
              </button>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Rechercher..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
              />
            </div>
          </div>

          {/* Channels */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-4">
              <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                Canaux
              </h2>
              <div className="space-y-1">
                {channels.map((channel) => (
                  <button
                    key={channel.id}
                    onClick={() => setSelectedChannel(channel.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                      selectedChannel === channel.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                    }`}
                  >
                    <Hash className="h-4 w-4" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium truncate">{channel.name}</span>
                        <span className="text-xs text-gray-400">{channel.members}</span>
                      </div>
                      <p className="text-xs text-gray-500 truncate">{channel.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Online Users */}
            <div className="border-t border-gray-200 p-4">
              <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                En Ligne ({onlineUsers.length})
              </h2>
              <div className="space-y-2">
                {onlineUsers.map((user, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="relative">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-8 h-8 rounded-full"
                      />
                      <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
                      <p className={`text-xs ${getRoleColor(user.role)}`}>
                        {getRoleLabel(user.role)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="bg-white border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Hash className="h-6 w-6 text-gray-400" />
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">
                    {currentChannel?.name}
                  </h1>
                  <p className="text-sm text-gray-500">
                    {currentChannel?.members} membres • {currentChannel?.description}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                  <Users className="h-5 w-5" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                  <Search className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
            <div className="space-y-6">
              {messages.map((message) => (
                <div key={message.id} className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-start space-x-3">
                    <img
                      src={message.user.avatar}
                      alt={message.user.name}
                      className="w-10 h-10 rounded-full flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-semibold text-gray-900">{message.user.name}</span>
                        <span className={`text-xs px-2 py-1 rounded ${getRoleColor(message.user.role)} bg-opacity-10`}>
                          Niveau {message.user.level}
                        </span>
                        <span className="text-sm text-gray-500">{message.timestamp}</span>
                      </div>
                      <p className="text-gray-700 mb-3">{message.content}</p>
                      
                      {message.attachments && (
                        <div className="space-y-2 mb-3">
                          {message.attachments.map((attachment, index) => (
                            <div key={index}>
                              {attachment.type === 'image' && (
                                <img
                                  src={attachment.url}
                                  alt="Attachment"
                                  className="max-w-md h-48 object-cover rounded-lg"
                                />
                              )}
                              {attachment.type === 'link' && (
                                <a
                                  href={attachment.url}
                                  className="block bg-blue-50 border border-blue-200 rounded-lg p-3 hover:bg-blue-100 transition-colors"
                                >
                                  <span className="text-blue-700 font-medium">{attachment.title}</span>
                                </a>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <button className="flex items-center space-x-1 hover:text-blue-600 transition-colors">
                          <ThumbsUp className="h-4 w-4" />
                          <span>{message.likes}</span>
                        </button>
                        <button className="flex items-center space-x-1 hover:text-blue-600 transition-colors">
                          <Reply className="h-4 w-4" />
                          <span>{message.replies} réponses</span>
                        </button>
                        <button className="p-1 hover:text-gray-700 transition-colors">
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Message Input */}
          <div className="bg-white border-t border-gray-200 p-4">
            <div className="flex items-end space-x-3">
              <div className="flex-1">
                <textarea
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder={`Écrivez un message dans #${currentChannel?.name}...`}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  rows={3}
                />
              </div>
              <button
                disabled={!newMessage.trim()}
                className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="h-5 w-5" />
              </button>
            </div>
            <div className="flex items-center justify-between mt-2 text-sm text-gray-500">
              <div className="flex items-center space-x-4">
                <span>Utilisez Shift + Entrée pour une nouvelle ligne</span>
              </div>
              <div>
                {newMessage.length}/2000
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;