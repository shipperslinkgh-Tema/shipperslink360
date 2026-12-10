import { useState, useRef, useEffect } from "react";
import {
  MessageCircle,
  X,
  Send,
  Users,
  Hash,
  Package,
  ChevronDown,
  Circle,
  Pencil,
  Trash2,
  Check,
  XCircle,
  Loader2,
  Paperclip,
  FileIcon,
  Image as ImageIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { useInternalChat, ChatChannelInfo } from "@/hooks/useInternalChat";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { chatAttachmentPath } from "@/lib/chatAttachments";

interface InternalChatBoxProps {
  isOpen: boolean;
  onToggle: () => void;
}

const departmentColors: Record<string, string> = {
  operations: "bg-accent",
  documentation: "bg-info",
  finance: "bg-success",
  trucking: "bg-warning",
  management: "bg-primary",
  
  warehouse: "bg-secondary",
};

const departmentLabels: Record<string, string> = {
  operations: "OPS",
  documentation: "DOC",
  finance: "FIN",
  trucking: "TRK",
  management: "MGT",
  
  warehouse: "WHS",
};

export function InternalChatBox({ isOpen, onToggle }: InternalChatBoxProps) {
  const [activeChannel, setActiveChannel] = useState("general");
  const {
    messages,
    loading,
    channels,
    sendMessage,
    sendFileMessage,
    editMessage,
    deleteMessage,
    currentUserId,
  } = useInternalChat(activeChannel);

  const [messageText, setMessageText] = useState("");
  const [showChannels, setShowChannels] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");
  const [uploading, setUploading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const selectedChannel = channels.find((c) => c.id === activeChannel) || channels[0];

  const attachments = messages.filter(msg => msg.file_url).map(msg => msg.file_url!);
  const { data: attachmentUrls = {} } = useQuery({
    queryKey: ["private-chat-attachments", currentUserId, attachments],
    enabled: !!currentUserId && isOpen && attachments.length > 0,
    staleTime: 45 * 60 * 1000,
    refetchInterval: 45 * 60 * 1000,
    queryFn: async () => {
      const entries = await Promise.all(attachments.map(async value => {
        const path = chatAttachmentPath(value, import.meta.env.VITE_SUPABASE_URL);
        if (!path) return [value, null] as const;
        const { data, error } = await supabase.storage.from("chat-attachments").createSignedUrl(path, 3600);
        return [value, error ? null : data?.signedUrl ?? null] as const;
      }));
      return Object.fromEntries(entries) as Record<string, string | null>;
    },
  });

  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  // Reset unread counter whenever the chat panel is open
  useEffect(() => {
    if (isOpen) setUnreadCount(0);
  }, [isOpen, activeChannel, messages.length]);

  // Subscribe to all incoming chat messages for unread alert badge
  useEffect(() => {
    if (!currentUserId) return;
    const channel = supabase
      .channel("chat-unread-alerts")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "chat_messages" },
        (payload) => {
          const row: any = payload.new;
          if (!row || row.sender_id === currentUserId) return;
          // Count as unread when chat is closed, or message belongs to another channel
          if (!isOpen || row.channel !== activeChannel) {
            setUnreadCount((c) => c + 1);
          }
        }
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [currentUserId, isOpen, activeChannel]);

  const handleSend = async () => {
    if (!messageText.trim()) return;
    const text = messageText;
    setMessageText("");
    await sendMessage(text);
  };

  const handleEdit = async (id: string) => {
    if (!editText.trim()) return;
    await editMessage(id, editText);
    setEditingId(null);
    setEditText("");
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !currentUserId) return;

    if (file.size > 10 * 1024 * 1024) {
      toast({ title: "File too large", description: "Maximum file size is 10MB", variant: "destructive" });
      return;
    }

    setUploading(true);
    try {
      const fileExt = file.name.split(".").pop();
      const filePath = `${currentUserId}/chat/${activeChannel}/${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("chat-attachments")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      await sendFileMessage(file.name, filePath);
    } catch (err: any) {
      console.error("Upload error:", err);
      toast({ title: "Upload failed", description: err.message, variant: "destructive" });
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const isImageFile = (fileName: string) => {
    return /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(fileName);
  };

  const formatTime = (timestamp: string) =>
    new Date(timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const getChannelIcon = (type: ChatChannelInfo["type"]) => {
    switch (type) {
      case "department": return <Users className="h-4 w-4" />;
      case "consolidation": return <Package className="h-4 w-4" />;
      default: return <Hash className="h-4 w-4" />;
    }
  };

  if (!isOpen) {
    return (
      <Button
        onClick={onToggle}
        aria-label="Open SLAC Messenger"
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg bg-primary hover:bg-primary/90 z-50"
      >
        <MessageCircle className="h-6 w-6" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1.5 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold flex items-center justify-center border-2 border-background animate-pulse">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </Button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-card border border-border rounded-xl shadow-2xl z-50 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex-shrink-0 flex items-center justify-between p-4 border-b border-primary/20 bg-primary text-primary-foreground">
        <div className="flex items-center gap-3">
          <div className="relative">
            <MessageCircle className="h-5 w-5 text-primary-foreground" />
            <Circle className="absolute -top-0.5 -right-0.5 h-2 w-2 fill-success text-success" />
          </div>
          <div>
            <h3 className="font-semibold text-sm text-primary-foreground">SLAC Messenger</h3>
            <p className="text-xs text-primary-foreground/70">#{selectedChannel.name}</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={onToggle} className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Channel Selector */}
      <div className="flex-shrink-0 border-b border-border relative">
        <button
          onClick={() => setShowChannels(!showChannels)}
          className="w-full px-4 py-2 flex items-center justify-between hover:bg-muted/50 transition-colors"
        >
          <div className="flex items-center gap-2 text-foreground">
            {getChannelIcon(selectedChannel.type)}
            <span className="font-medium text-sm">{selectedChannel.name}</span>
          </div>
          <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition-transform", showChannels && "rotate-180")} />
        </button>

        {showChannels && (
          <div className="absolute left-0 right-0 top-full z-10 border border-border bg-card shadow-lg rounded-b-lg max-h-52 overflow-y-auto">
            {channels.map((channel) => (
              <button
                key={channel.id}
                onClick={() => {
                  setActiveChannel(channel.id);
                  setShowChannels(false);
                }}
                className={cn(
                  "w-full px-4 py-2.5 flex items-center gap-2 hover:bg-muted/50 transition-colors text-left text-foreground",
                  activeChannel === channel.id && "bg-primary/10 text-primary font-medium"
                )}
              >
                {getChannelIcon(channel.type)}
                <span className="text-sm">{channel.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Messages - native scrollable div */}
      <div
        ref={messagesContainerRef}
        className="flex-1 overflow-y-auto p-4 min-h-0"
      >
        <div className="space-y-4">
          {loading && (
            <div className="flex justify-center py-8">
              <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
            </div>
          )}
          {!loading && messages.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-8">
              No messages yet. Start the conversation!
            </p>
          )}
          {messages.map((msg) => {
            const isOwn = msg.sender_id === currentUserId;
            return (
              <div key={msg.id} className="flex gap-3 group">
                <Avatar className="h-8 w-8 flex-shrink-0">
                  <AvatarFallback
                    className={cn(
                      "text-[10px] text-white font-semibold",
                      departmentColors[msg.sender_department || ""] || "bg-muted"
                    )}
                  >
                    {msg.sender_name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm text-foreground">{msg.sender_name}</span>
                    {msg.sender_department && (
                      <Badge
                        variant="outline"
                        className={cn(
                          "text-[9px] px-1.5 py-0 h-4 border-0 text-white",
                          departmentColors[msg.sender_department] || "bg-muted"
                        )}
                      >
                        {departmentLabels[msg.sender_department] || msg.sender_department}
                      </Badge>
                    )}
                    <span className="text-[10px] text-muted-foreground">{formatTime(msg.created_at)}</span>
                    {msg.is_edited && <span className="text-[9px] text-muted-foreground italic">(edited)</span>}
                  </div>

                  {editingId === msg.id ? (
                    <div className="flex gap-1 items-center">
                      <Input
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        className="h-7 text-sm"
                        autoFocus
                        onKeyDown={(e) => e.key === "Enter" && handleEdit(msg.id)}
                      />
                      <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => handleEdit(msg.id)}>
                        <Check className="h-3 w-3" />
                      </Button>
                      <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => setEditingId(null)}>
                        <XCircle className="h-3 w-3" />
                      </Button>
                    </div>
                  ) : (
                    <>
                      {msg.message && <p className="text-sm text-foreground/90 break-words">{msg.message}</p>}
                      {msg.file_url && attachmentUrls[msg.file_url] && (
                        <a
                          href={attachmentUrls[msg.file_url]!}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-block"
                        >
                          {msg.file_name && isImageFile(msg.file_name) ? (
                            <img
                              src={attachmentUrls[msg.file_url]!}
                              alt={msg.file_name}
                              className="max-w-[200px] max-h-[150px] rounded-md border border-border object-cover"
                            />
                          ) : (
                            <div className="flex items-center gap-2 px-3 py-2 bg-muted/50 rounded-md border border-border hover:bg-muted transition-colors">
                              <FileIcon className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                              <span className="text-xs text-primary truncate max-w-[180px]">
                                {msg.file_name || "Attachment"}
                              </span>
                            </div>
                          )}
                        </a>
                      )}
                      {msg.file_url && !attachmentUrls[msg.file_url] && <p className="text-xs text-muted-foreground">Attachment unavailable or loading.</p>}
                    </>
                  )}

                  {msg.consolidation_ref && (
                    <Badge variant="outline" className="mt-1 text-[10px] bg-muted/50">
                      <Package className="h-3 w-3 mr-1" />
                      {msg.consolidation_ref}
                    </Badge>
                  )}
                </div>

                {/* Actions for own messages */}
                {isOwn && editingId !== msg.id && (
                  <div className="flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-6 w-6"
                      onClick={() => {
                        setEditingId(msg.id);
                        setEditText(msg.message);
                      }}
                    >
                      <Pencil className="h-3 w-3" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-6 w-6 text-destructive"
                      onClick={() => deleteMessage(msg.id)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                )}
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="flex-shrink-0 p-3 border-t border-border bg-muted/20">
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          onChange={handleFileUpload}
          accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.csv,.txt"
        />
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <Button
            type="button"
            size="icon"
            variant="ghost"
            className="h-9 w-9 flex-shrink-0 text-muted-foreground hover:text-foreground"
            onClick={() => fileInputRef.current?.click()}
            aria-label="Attach file"
            disabled={uploading}
          >
            {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Paperclip className="h-4 w-4" />}
          </Button>
          <Input
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            placeholder={`Message #${selectedChannel.name}...`}
            className="flex-1 h-9 bg-background"
          />
          <Button
            type="submit"
            size="icon"
            className="h-9 w-9 flex-shrink-0 bg-primary hover:bg-primary/90"
            disabled={!messageText.trim() || uploading}
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
