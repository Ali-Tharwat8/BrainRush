// import { useState, useRef, useEffect } from "react";
// import { Send, Flag, AlertTriangle } from "lucide-react"; // Added Flag icon

// // Shadcn Components
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Separator } from "@/components/ui/separator";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogDescription,
//   DialogFooter,
//   DialogTrigger,
//   DialogClose,
// } from "@/components/ui/dialog"; // <--- Import your converted Dialog

// // ✅ ADD 'players' prop here
// export const PartyChat = ({
//   messages,
//   onSendMessage,
//   currentUser,
//   players = [],
// }) => {
//   const [input, setInput] = useState("");
//   const scrollRef = useRef(null);

//   useEffect(() => {
//     if (scrollRef.current) {
//       scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
//     }
//   }, [messages]);

//   const handleSend = (e) => {
//     e.preventDefault();
//     if (!input.trim()) return;
//     onSendMessage(input);
//     setInput("");
//   };

//   return (
//     <Card className="border-primary/20 bg-black/40 backdrop-blur-md h-full min-h-[500px] flex flex-col">
//       <CardHeader className="pb-3">
//         <CardTitle className="flex items-center gap-2 text-neon-cyan text-base">
//           {/* Header Visuals */}
//           <div className="relative">
//             <div className="absolute -inset-1 bg-neon-cyan/20 rounded-full blur-sm animate-pulse" />
//             <div className="relative bg-background rounded-full p-1 border border-neon-cyan/50">
//               <div className="w-1.5 h-1.5 bg-neon-cyan rounded-full" />
//             </div>
//           </div>
//           Secure Comms
//         </CardTitle>
//       </CardHeader>

//       <Separator className="bg-white/10" />

//       <CardContent
//         className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent"
//         ref={scrollRef}
//       >
//         {messages.length === 0 ? (
//           <div className="h-full flex flex-col items-center justify-center text-muted-foreground/50 text-xs italic">
//             <p>Channel open.</p>
//           </div>
//         ) : (
//           messages.map((msg, i) => {
//             const isMe = msg.sender === currentUser?.username;
//             const isSystem = msg.type === "system";

//             // ✅ LOOKUP LOGIC: Find player details for this sender
//             const senderInfo = players.find((p) => p.username === msg.sender);

//             // Use Display Name if available, otherwise Username
//             const displayName = senderInfo?.displayName || msg.sender;

//             // Optional: Use their custom color too!
//             const customColor = senderInfo?.fontColor || null;

//             if (isSystem) {
//               return (
//                 <div key={i} className="flex justify-center my-2">
//                   <span className="text-[10px] uppercase tracking-widest text-muted-foreground/60 border border-white/5 px-2 py-0.5 rounded-full bg-black/20">
//                     {msg.content}
//                   </span>
//                 </div>
//               );
//             }

//             return (
//               <div
//                 key={i}
//                 className={`flex w-full group ${isMe ? "justify-end" : "justify-start"}`}
//               >
//                 <div
//                   className={`
//                   relative max-w-[85%] rounded-xl px-3 py-2 text-sm shadow-sm
//                   ${
//                     isMe
//                       ? "bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan rounded-br-none"
//                       : "bg-white/5 border border-white/10 text-foreground rounded-bl-none"
//                   }
//                 `}
//                 >
//                   {/* Sender Name (Display Name) */}
//                   {!isMe && (
//                     <p
//                       className="text-[10px] text-muted-foreground font-bold mb-1 uppercase tracking-wide"
//                       style={{ color: customColor }} // Apply their custom color
//                     >
//                       {displayName}
//                     </p>
//                   )}
//                   <p className="break-words leading-relaxed">{msg.content}</p>
                  
//                   {/* Timestamp */}
//                   <p className="text-[9px] opacity-40 text-right mt-1 font-mono">
//                     {msg.timestamp ? new Date(msg.timestamp).toLocaleTimeString([], {
//                       hour: "2-digit",
//                       minute: "2-digit",
//                     }) : ""}
//                   </p>
//                 </div>
//               </div>
//             );
//           })
//         )}
//       </CardContent>

//       <div className="p-3 border-t border-white/5 bg-black/20">
//         <form onSubmit={handleSend} className="flex gap-2">
//           <Input
//             value={input}
//             onChange={(e) => setInput(e.target.value)}
//             placeholder="Type message..."
//             className="flex-1 bg-background/50 border-white/10 focus-visible:ring-neon-cyan/50 h-10"
//           />
//           <Button
//             type="submit"
//             size="icon"
//             disabled={!input.trim()}
//             className="bg-neon-cyan text-black hover:bg-neon-cyan/80 shadow-[0_0_10px_rgba(34,211,238,0.3)] h-10 w-10"
//           >
//             <Send className="w-4 h-4" />
//           </Button>
//         </form>
//       </div>
//     </Card>
//   );
// };



import { useState, useRef, useEffect } from "react";
import { Send, Flag, AlertTriangle } from "lucide-react"; 

// Shadcn Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog"; 

export const PartyChat = ({
  messages,
  onSendMessage,
  currentUser,
  players = [], // From Code 2 (for Display Names)
  onReport,     // From Code 1 (for Reporting)
}) => {
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

   const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSendMessage(input);
    setInput("");
  };

  return (
    <Card className="border-primary/20 bg-black/40 backdrop-blur-md h-full min-h-[500px] flex flex-col">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-neon-cyan text-base">
          {/* Header Visuals */}
          <div className="relative">
            <div className="absolute -inset-1 bg-neon-cyan/20 rounded-full blur-sm animate-pulse" />
            <div className="relative bg-background rounded-full p-1 border border-neon-cyan/50">
              <div className="w-1.5 h-1.5 bg-neon-cyan rounded-full" />
            </div>
          </div>
          Secure Comms
        </CardTitle>
      </CardHeader>

      <Separator className="bg-white/10" />

      <CardContent
        className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent"
        ref={scrollRef}
      >
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-muted-foreground/50 text-xs italic">
            <p>Channel open.</p>
          </div>
        ) : (
          messages.map((msg, i) => {
            const isMe = msg.sender === currentUser?.username;
            const isSystem = msg.type === "system";

            // --- MERGED: Player Lookup Logic ---
            const senderInfo = players.find((p) => p.username === msg.sender);
            const displayName = senderInfo?.displayName || msg.sender;
            const customColor = senderInfo?.fontColor || null;

            if (isSystem) {
              return (
                <div key={i} className="flex justify-center my-2">
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground/60 border border-white/5 px-2 py-0.5 rounded-full bg-black/20">
                    {msg.content}
                  </span>
                </div>
              );
            }

            return (
              <div
                key={i}
                className={`flex w-full group ${isMe ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`
                  relative max-w-[85%] rounded-xl px-3 py-2 text-sm shadow-sm
                  ${
                    isMe
                      ? "bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan rounded-br-none"
                      : "bg-white/5 border border-white/10 text-foreground rounded-bl-none"
                  }
                `}
                >
                  {/* --- MERGED: Header Row (Name + Report) --- */}
                  {!isMe && (
                    <div className="flex justify-between items-center mb-1 gap-2">
                      <p 
                        className="text-[10px] text-muted-foreground font-bold uppercase tracking-wide"
                        style={{ color: customColor || undefined }}
                      >
                        {displayName}
                      </p>

                      {/* --- REPORT BUTTON (Code 1) --- */}
                      <Dialog>
                        <DialogTrigger asChild>
                          <button 
                            className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-red-500"
                            title="Report User"
                          >
                            <Flag className="w-3 h-3" />
                          </button>
                        </DialogTrigger>
                        
                        <DialogContent className="border-red-500/30 bg-black/95">
                          <DialogHeader>
                            <DialogTitle className="flex items-center gap-2 text-red-500">
                              <AlertTriangle className="w-5 h-5" />
                              Report {displayName}
                            </DialogTitle>
                            <DialogDescription>
                              Are you sure you want to report this message to the admin?
                            </DialogDescription>
                          </DialogHeader>

                          <div className="py-4">
                            <div className="p-3 rounded-md bg-white/5 border border-white/10 text-sm italic text-white/90">
                              "{msg.content}"
                            </div>
                          </div>

                          <DialogFooter>
                            <DialogClose asChild>
                              <Button variant="ghost">Cancel</Button>
                            </DialogClose>
                            <DialogClose asChild>
                              <Button
                                variant="destructive"
                                onClick={() => {
                                  onReport(msg.sender, currentUser.username, msg.content);
                                }}
                              >
                                Submit Report
                              </Button>
                            </DialogClose>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                      {/* ----------------------------- */}
                    </div>
                  )}

                  <p className="break-words leading-relaxed">{msg.content}</p>
                  
                  <p className="text-[9px] opacity-40 text-right mt-1 font-mono">
                    {msg.timestamp ? new Date(msg.timestamp).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    }) : ""}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </CardContent>

      <div className="p-3 border-t border-white/5 bg-black/20">
        <form onSubmit={handleSend} className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type message..."
            className="flex-1 bg-background/50 border-white/10 focus-visible:ring-neon-cyan/50 h-10"
          />
          <Button
            type="submit"
            size="icon"
            disabled={!input.trim()}
            className="bg-neon-cyan text-black hover:bg-neon-cyan/80 shadow-[0_0_10px_rgba(34,211,238,0.3)] h-10 w-10"
          >
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </div>
    </Card>
  );
};



