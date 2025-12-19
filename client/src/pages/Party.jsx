// Party.jsx
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Send, Users, Trophy } from "lucide-react";
import { Button } from "../components/ui/button"; 


const Party = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const party = parties.find((p) => p.id === id);
  
  const [messages, setMessages] = useState(party?.messages || []);
  const [newMessage, setNewMessage] = useState("");
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [hasAnswered, setHasAnswered] = useState(false);

  if (!party) {
    return (
      <div className="min-h-screen pt-20 px-4 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-display font-bold text-foreground mb-4">Party not found</h1>
          <Button variant="gaming" onClick={() => navigate("/")}>
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    
    const message = {
      id: Date.now().toString(),
      senderId: "current-user",
      senderName: "You",
      senderAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=CurrentUser",
      content: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    
    setMessages([...messages, message]);
    setNewMessage("");
  };

  const handleAnswerSelect = (index) => {
    if (hasAnswered) return;
    setSelectedAnswer(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;
    setHasAnswered(true);
  };

  return (
    <div className="min-h-screen pt-16 pb-4">
      <div className="container mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className="flex items-center gap-4 py-4 mb-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-xl font-display font-bold text-foreground">{party.name}</h1>
            <p className="text-sm text-muted-foreground">Hosted by {party.hostName}</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
            <Users className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">{party.currentPlayers}/{party.maxPlayers}</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 h-[calc(100vh-180px)]">
          {/* Game Area */}
          <div className="lg:col-span-2 glass-card rounded-2xl border border-border/50 p-6 flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Trophy className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="font-display font-semibold text-foreground">{party.game}</h2>
                <p className="text-sm text-muted-foreground">Question 1 of 10</p>
              </div>
            </div>

            {party.currentQuestion && (
              <div className="flex-1 flex flex-col">
                <div className="glass-card rounded-xl p-6 mb-6 border border-primary/20">
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {party.currentQuestion.question}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  {party.currentQuestion.options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleAnswerSelect(index)}
                      disabled={hasAnswered}
                      className={`p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                        selectedAnswer === index
                          ? hasAnswered
                            ? index === party.currentQuestion?.correctAnswer
                              ? 'border-success bg-success/10 text-success'
                              : 'border-destructive bg-destructive/10 text-destructive'
                            : 'border-primary bg-primary/10 text-foreground'
                          : hasAnswered && index === party.currentQuestion?.correctAnswer
                            ? 'border-success bg-success/10 text-success'
                            : 'border-border bg-card hover:border-primary/50 text-foreground'
                      } ${hasAnswered ? 'cursor-default' : 'cursor-pointer'}`}
                    >
                      <span className="font-medium">{String.fromCharCode(65 + index)}.</span> {option}
                    </button>
                  ))}
                </div>

                <Button
                  variant="gaming"
                  className="w-full sm:w-auto sm:self-center"
                  onClick={handleSubmitAnswer}
                  disabled={selectedAnswer === null || hasAnswered}
                >
                  {hasAnswered ? 'Waiting for next question...' : 'Submit Answer'}
                </Button>
              </div>
            )}

            {/* Participants & Scores */}
            <div className="mt-auto pt-6 border-t border-border/50">
              <h4 className="text-sm font-medium text-muted-foreground mb-3">Leaderboard</h4>
              <div className="flex flex-wrap gap-3">
                {party.participants.sort((a, b) => b.score - a.score).map((participant, index) => (
                  <div
                    key={participant.id}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-card border border-border/50"
                  >
                    {/* FIXED LINE BELOW: Added backticks and brackets for template literal */}
                    <span className={`text-xs font-bold ${
                      index === 0 ? 'text-yellow-500' : 
                      index === 1 ? 'text-gray-400' : 
                      index === 2 ? 'text-amber-600' : 'text-muted-foreground'
                    }`}>
                      #{index + 1}
                    </span>
                    <img src={participant.avatar} alt={participant.name} className="w-6 h-6 rounded-full" />
                    <span className="text-sm font-medium text-foreground">{participant.name}</span>
                    <span className="text-xs text-primary font-semibold">{participant.score} pts</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Chat Area */}
          <div className="glass-card rounded-2xl border border-border/50 flex flex-col h-full">
            <div className="p-4 border-b border-border/50">
              <h3 className="font-display font-semibold text-foreground">Party Chat</h3>
              <p className="text-xs text-muted-foreground">{messages.length} messages</p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 ? (
                <p className="text-center text-muted-foreground text-sm py-8">No messages yet. Start the conversation!</p>
              ) : (
                messages.map((message) => (
                  <div key={message.id} className="flex gap-3">
                    <img
                      src={message.senderAvatar}
                      alt={message.senderName}
                      className="w-8 h-8 rounded-full flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-2">
                        <span className="font-medium text-sm text-foreground">{message.senderName}</span>
                        <span className="text-xs text-muted-foreground">{message.timestamp}</span>
                      </div>
                      <p className="text-sm text-muted-foreground break-words">{message.content}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-4 border-t border-border/50">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-2 rounded-xl bg-input border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
                />
                <Button variant="gaming" size="icon" onClick={handleSendMessage}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Party;