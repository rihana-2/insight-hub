import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Send, 
  Paperclip, 
  Smile, 
  Video, 
  Phone,
  Hash,
  Plus,
  MoreVertical,
  AtSign,
} from 'lucide-react';
import type { SecondarySelection } from '@/pages/Dashboard';
import type { User } from '@/lib/localStorage';
import { useChannels, useMessages } from '@/hooks/useLocalStorage';

interface ChannelsViewProps {
  selection: SecondarySelection;
  user: User;
}

export function ChannelsView({ selection, user }: ChannelsViewProps) {
  const { data: channels } = useChannels();
  const { data: messages, add: addMessage, getByChannel } = useMessages();
  const [messageText, setMessageText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Get current channel
  const currentChannelId = selection.subItem || 'general';
  const channelIdMap: Record<string, string> = {
    'general': '1',
    'announcements': '2',
    'litigation-team': '3',
    'corporate-deals': '4',
  };
  const actualChannelId = channelIdMap[currentChannelId] || '1';
  const currentChannel = channels.find(c => c.id === actualChannelId);
  const channelMessages = getByChannel(actualChannelId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [channelMessages]);

  const handleSendMessage = () => {
    if (!messageText.trim()) return;

    addMessage({
      channelId: actualChannelId,
      userId: user.id,
      userName: user.name,
      content: messageText,
      timestamp: new Date().toISOString(),
    });
    setMessageText('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  };

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    }
    return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  };

  // Group messages by date
  const messagesByDate: Record<string, typeof channelMessages> = {};
  channelMessages.forEach(msg => {
    const date = formatDate(msg.timestamp);
    if (!messagesByDate[date]) {
      messagesByDate[date] = [];
    }
    messagesByDate[date].push(msg);
  });

  return (
    <div className="h-full flex flex-col">
      {/* Channel Header */}
      <div className="h-16 px-6 flex items-center justify-between border-b bg-background">
        <div className="flex items-center gap-3">
          <Hash size={20} className="text-muted-foreground" />
          <div>
            <h2 className="font-semibold">{currentChannel?.name || currentChannelId}</h2>
            <p className="text-xs text-muted-foreground">
              {currentChannel?.members.length || 0} members
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <Video size={18} />
          </Button>
          <Button variant="ghost" size="icon">
            <Phone size={18} />
          </Button>
          <Button variant="ghost" size="icon">
            <MoreVertical size={18} />
          </Button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
        {Object.entries(messagesByDate).map(([date, msgs]) => (
          <div key={date}>
            {/* Date separator */}
            <div className="flex items-center gap-4 my-4">
              <div className="flex-1 h-px bg-border" />
              <span className="text-xs text-muted-foreground font-medium">{date}</span>
              <div className="flex-1 h-px bg-border" />
            </div>

            {/* Messages */}
            <div className="space-y-4">
              {msgs.map((message) => (
                <div key={message.id} className="flex items-start gap-3 group hover:bg-muted/50 p-2 -mx-2 rounded-lg">
                  <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-medium text-sm flex-shrink-0">
                    {message.userName.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className="font-semibold text-sm">{message.userName}</span>
                      <span className="text-xs text-muted-foreground">{formatTime(message.timestamp)}</span>
                    </div>
                    <p className="text-sm text-foreground mt-0.5">{message.content}</p>
                    {message.attachments && message.attachments.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {message.attachments.map((attachment, i) => (
                          <div 
                            key={i}
                            className="flex items-center gap-2 bg-muted px-3 py-2 rounded-md text-sm"
                          >
                            <Paperclip size={14} />
                            {attachment.name}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />

        {channelMessages.length === 0 && (
          <div className="text-center py-12">
            <Hash className="mx-auto text-muted-foreground mb-4" size={48} />
            <h3 className="font-medium text-lg">Welcome to #{currentChannel?.name || currentChannelId}</h3>
            <p className="text-muted-foreground">
              This is the start of the channel. Send a message to begin the conversation.
            </p>
          </div>
        )}
      </div>

      {/* Message Input */}
      <div className="p-4 border-t bg-background">
        <div className="flex items-center gap-2 bg-muted rounded-lg px-4 py-2">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Plus size={18} />
          </Button>
          <Input
            placeholder={`Message #${currentChannel?.name || currentChannelId}`}
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            onKeyPress={handleKeyPress}
            className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
          />
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Paperclip size={18} />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Smile size={18} />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <AtSign size={18} />
          </Button>
          <Button 
            size="icon" 
            className="h-8 w-8 bg-primary hover:bg-primary/90"
            onClick={handleSendMessage}
            disabled={!messageText.trim()}
          >
            <Send size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}
