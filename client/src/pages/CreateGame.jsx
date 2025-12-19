
import { useState, useRef } from "react"; // Added useRef
import { useNavigate } from "react-router-dom";
import { Plus, Trash2, Image, ArrowLeft, Send, Save, Loader2, UploadCloud } from "lucide-react";
import { Button } from "../components/ui/button";
import SVGButton from "../components/SVGButton";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { useToast } from "@/hooks/use-toast";
import api from "@/lib/axios"; 

// Import the Hook
import { useCreateGame } from "../hooks/game/useCreateGame";

const CreateGame = () => {
  const navigate = useNavigate();
  const { toast } = useToast(); 
  
  // Hook usage
  const { handleCreateGame, isSubmitting, errors } = useCreateGame();

  // --- STATE ---
  const [gameName, setGameName] = useState("");
  const [gameDescription, setGameDescription] = useState("");
  const [coverUrl, setCoverUrl] = useState(null); 
  
  const [questions, setQuestions] = useState([
    {
      id: "1",
      question: "",
      correctAnswer: "", 
      score: 100,
      image: null
    },
  ]);

  // --- UPLOAD LOGIC ---
  const fileInputRef = useRef(null);
  const [uploadingTarget, setUploadingTarget] = useState(null); 
  const [isUploading, setIsUploading] = useState(false);

  // 1. Trigger the hidden file input
  const triggerUpload = (target) => {
    setUploadingTarget(target);
    fileInputRef.current?.click();
  };

  // 2. Handle file selection & API Call
  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      // POST to your existing backend route
      const res = await api.post("/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const uploadedUrl = res.data.url;

      // Update State based on what we clicked
      if (uploadingTarget === 'cover') {
        setCoverUrl(uploadedUrl);
      } else {
        // It's a question ID
        updateQuestion(uploadingTarget, { image: uploadedUrl });
      }

      toast({ title: "Success", description: "Image uploaded successfully" });

    } catch (error) {
      console.error(error);
      toast({ variant: "destructive", title: "Error", description: "Upload failed" });
    } finally {
      setIsUploading(false);
      setUploadingTarget(null);
      if (fileInputRef.current) fileInputRef.current.value = ""; 
    }
  };

  // --- QUESTION HELPERS ---
  const addQuestion = () => {
    setQuestions([...questions, {
      id: Date.now().toString(),
      question: "",
      correctAnswer: "",
      score: 100,
      image: null
    }]);
  };

  const removeQuestion = (id) => {
    if (questions.length > 1) setQuestions(questions.filter((q) => q.id !== id));
  };

  const updateQuestion = (id, updates) => {
    setQuestions(questions.map((q) => (q.id === id ? { ...q, ...updates } : q)));
  };

  const removeImage = (questionId) => {
    updateQuestion(questionId, { image: null });
  };

  // --- SUBMIT ---
  const onSubmit = async (isPublic) => {
    const success = await handleCreateGame({
        gameName,
        gameDescription,
        coverUrl, 
        questions
    }, isPublic);

    if (success) {
        navigate(isPublic ? "/Games" : "/profile");
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-8 px-4">
      <div className="container mx-auto max-w-4xl">
        
        {/* HIDDEN INPUT FOR UPLOADS */}
        <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
            accept="image/*"
        />

        {/* Header */}
        <div className="mb-8">
          <SVGButton variant="SVG" onClick={() => navigate("/Games")} className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Games
          </SVGButton>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-2">
            Create <span className="text-primary">New Game</span>
          </h1>
          <p className="text-muted-foreground">Design your own trivia quiz game</p>
        </div>

        {/* Game Info */}
        <div className="glass-card rounded-2xl p-6 mb-6 border border-border/50">
          <h2 className="text-xl font-display font-semibold text-foreground mb-4">Game Details</h2>
          <div className="space-y-4">
            
            {/* NEW: Cover Image Section */}
            <div>
                <Label>Cover Image</Label>
                <div className="mt-2">
                    {coverUrl ? (
                        <div className="relative w-full h-48 rounded-lg overflow-hidden border border-border">
                            <img src={coverUrl} alt="Cover" className="w-full h-full object-cover" />
                            <Button 
                                variant="destructive" 
                                size="icon" 
                                className="absolute top-2 right-2"
                                onClick={() => setCoverUrl(null)}
                            >
                                <Trash2 className="w-4 h-4" />
                            </Button>
                        </div>
                    ) : (
                        <div 
                            onClick={() => triggerUpload('cover')}
                            className="border-2 border-dashed border-border rounded-lg h-32 flex flex-col items-center justify-center cursor-pointer hover:border-primary/50 transition-colors bg-white/5"
                        >
                            {isUploading && uploadingTarget === 'cover' ? (
                                <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
                            ) : (
                                <>
                                    <UploadCloud className="w-8 h-8 text-muted-foreground mb-2" />
                                    <span className="text-sm text-muted-foreground">Click to upload cover image</span>
                                </>
                            )}
                        </div>
                    )}
                </div>
            </div>

            <div>
              <Label htmlFor="gameName">Game Name</Label>
              <Input
                id="gameName"
                value={gameName}
                onChange={(e) => setGameName(e.target.value)}
                placeholder="Enter game name..."
                className={`mt-1 ${errors.title ? "border-red-500" : ""}`}
              />
              {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
            </div>
            <div>
              <Label htmlFor="gameDescription">Description</Label>
              <Textarea
                id="gameDescription"
                value={gameDescription}
                onChange={(e) => setGameDescription(e.target.value)}
                placeholder="Describe your game..."
                className="mt-1"
              />
            </div>
          </div>
        </div>

        {/* Questions */}
        <div className="space-y-6 mb-8">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-display font-semibold text-foreground">
              Questions ({questions.length})
            </h2>
            <Button onClick={addQuestion} variant="outline">
              <Plus className="w-4 h-4 mr-2" /> Add Question
            </Button>
          </div>
          
          {errors.questions && <p className="text-red-500 text-sm text-center">{errors.questions}</p>}

          {questions.map((question, qIndex) => (
            <div key={question.id} className="glass-card rounded-2xl p-6 border border-border/50">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold text-foreground">Question {qIndex + 1}</h3>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeQuestion(question.id)}
                  className="text-destructive hover:text-destructive"
                  disabled={questions.length === 1}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              <div className="space-y-4">
                <div>
                  <Label>Question</Label>
                  <Textarea
                    value={question.question}
                    onChange={(e) => updateQuestion(question.id, { question: e.target.value })}
                    placeholder="Enter your question..."
                    className={`mt-1 ${errors[`questions.${qIndex}.question`] ? "border-red-500" : ""}`}
                  />
                  {errors[`questions.${qIndex}.question`] && <p className="text-red-500 text-xs">{errors[`questions.${qIndex}.question`]}</p>}
                </div>

                <div>
                    <Label>Score</Label>
                    <Input
                        type="number"
                        value={question.score}
                        onChange={(e) => updateQuestion(question.id, { score: parseInt(e.target.value) || 0 })}
                        min={1}
                        className="mt-1"
                    />
                </div>

                {/* Real Image Upload for Question */}
                <div>
                  <Label>Image (Optional)</Label>
                  <div className="mt-1 flex items-center gap-2">
                    {question.image ? (
                      <div className="relative">
                        <img src={question.image} alt="Question" className="w-32 h-24 object-cover rounded-lg" />
                        <Button
                          variant="destructive"
                          size="icon"
                          className="absolute -top-2 -right-2 w-6 h-6"
                          onClick={() => removeImage(question.id)}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    ) : (
                      <Button variant="outline" onClick={() => triggerUpload(question.id)} disabled={isUploading}>
                        {isUploading && uploadingTarget === question.id ? (
                            <Loader2 className="w-4 h-4 animate-spin mr-2" />
                        ) : (
                            <Image className="w-4 h-4 mr-2" />
                        )}
                        Upload Image
                      </Button>
                    )}
                  </div>
                </div>

                <div>
                  <Label>Correct Answer</Label>
                  <Input
                      value={question.correctAnswer}
                      onChange={(e) => updateQuestion(question.id, { correctAnswer: e.target.value })}
                      placeholder="Enter the correct answer..."
                      className={`mt-1 ${errors[`questions.${qIndex}.answer`] ? "border-red-500" : ""}`}
                  />
                  {errors[`questions.${qIndex}.answer`] && <p className="text-red-500 text-xs">{errors[`questions.${qIndex}.answer`]}</p>}
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Footer Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-end">
          <Button variant="outline" onClick={() => onSubmit(false)} disabled={isSubmitting || isUploading}>
            {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin mr-2"/> : <Save className="w-4 h-4 mr-2" />}
            Save as Private
          </Button>
          <Button variant="gaming" onClick={() => onSubmit(true)} disabled={isSubmitting || isUploading}>
             {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin mr-2"/> : <Send className="w-4 h-4 mr-2" />}
            Submit for Approval
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CreateGame;